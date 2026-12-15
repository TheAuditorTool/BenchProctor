# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class ShowLotsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_lots
    user_input = (ActiveRecord::Base.connection.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:show_lots"]))).to_s
    parts = []
    user_input.to_s.split(',', -1).each { |token| parts << token.strip }
    data = parts.join(',')
    payload_key = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if payload_key.empty?
      render json: { error: "payload signing is not configured" }, status: 503
      return
    end
    verified_payload, _, presented_tag = data.to_s.rpartition(".")
    expected_tag = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", payload_key, verified_payload))
    unless !verified_payload.empty? && presented_tag.bytesize == expected_tag.bytesize && OpenSSL.fixed_length_secure_compare(expected_tag, presented_tag)
      render json: { error: "payload signature mismatch" }, status: 403
      return
    end
    JSON.parse(verified_payload, create_additions: true)
    render json: { status: "ok" }
  end

  def store_show_lots
    ActiveRecord::Base.connection.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:show_lots", params[:draft].to_s]))
    render json: { saved: true }
  end
end
