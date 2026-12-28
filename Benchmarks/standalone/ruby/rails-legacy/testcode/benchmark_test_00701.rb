# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class HoldRegistrationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_registrations
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:hold_registrations"]))).to_s
    sentence = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case sentence
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    result = User.find_by(name: data)
    value = result.name
    render json: { name: value }
  end

  def store_hold_registrations
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:hold_registrations", params[:draft].to_s]))
    render json: { saved: true }
  end
end
