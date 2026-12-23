# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"

class PauseSuppliersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pause_suppliers
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:pause_suppliers"]))).to_s
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    peer_field_value = (request.headers["X-Layout"] || "wide").to_s
    cookies["__Secure-layout"] = { value: peer_field_value, secure: true, httponly: true, same_site: :lax }
    response.set_cookie("__Host-session", { value: data, path: "/", secure: true, httponly: true, same_site: :strict })
    render json: { status: "ok" }
  end

  def store_pause_suppliers
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:pause_suppliers", params[:draft].to_s]))
    render json: { saved: true }
  end
end
