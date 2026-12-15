# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "cgi/escape"

class HoldCustomersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_customers
    user_input = (ActiveRecord::Base.lease_connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:hold_customers"]))).to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    cookie_value = CGI.escape(data.to_s)
    response.set_header("Set-Cookie", "__Secure-session=" + cookie_value + "; Path=/; Secure; HttpOnly; SameSite=Strict")
    render json: { status: "ok" }
  end

  def store_hold_customers
    ActiveRecord::Base.lease_connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:hold_customers", params[:draft].to_s]))
    render json: { saved: true }
  end
end
