# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class CloseBalancesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_balances
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:close_balances"]))).to_s
    segment = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case segment
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    result = User.find_by(name: data)
    if !result.nil?
      value = result.name
      render json: { name: value }
    else
      render json: { error: "not found" }, status: 404
    end
  end

  def store_close_balances
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:close_balances", params[:draft].to_s]))
    render json: { saved: true }
  end
end
