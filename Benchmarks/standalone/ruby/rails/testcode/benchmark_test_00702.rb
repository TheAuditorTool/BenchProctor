# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ListBudgetsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def list_budgets
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:list_budgets"]))).to_s
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    unless data =~ /\A[a-zA-Z0-9_.#\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    updated = ActiveRecord::Base.with_connection { |conn| conn.exec_update("UPDATE users SET locked = 1 WHERE id = '" + data + "'") }
    render json: { updated: updated }
  end

  def store_list_budgets
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:list_budgets", params[:draft].to_s]))
    render json: { saved: true }
  end
end
