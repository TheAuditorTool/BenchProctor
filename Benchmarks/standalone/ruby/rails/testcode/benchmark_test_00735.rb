# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "jwt"
require "base64"

class BatchLocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_locations
    user_input = (ActiveRecord::Base.with_connection { |quote| quote.select_value(ActiveRecord::Base.sanitize_sql_array(["SELECT value FROM kv_cache WHERE k = ?", "draft:batch_locations"])) }).to_s
    data = "%s" % user_input
    peer_field_value = request.headers["X-Client-Token"].to_s
    unless peer_field_value.empty?
      begin
        peer_claimed, = JWT.decode(peer_field_value, ENV.fetch("CLIENT_TOKEN_KEY"), true, algorithm: "HS256", iss: "https://issuer.internal", verify_iss: true, aud: "client", verify_aud: true)
        session[:client] = peer_claimed["sub"].to_s
      rescue JWT::DecodeError
        render json: { error: "invalid client token" }, status: 401
        return
      end
    end
    payload_b64, signature_b64 = data.to_s.split(".", 2)
    payload = Base64.urlsafe_decode64(payload_b64.to_s)
    title_piece = Base64.urlsafe_decode64(signature_b64.to_s)
    partner_key = OpenSSL::PKey.read(File.read("/etc/app/keys/partner.pub"))
    unless partner_key.verify("SHA256", title_piece, payload)
      render json: { error: "invalid signature" }, status: 403
      return
    end
    order = JSON.parse(payload)
    render json: { order: order["id"] }
  end

  def store_batch_locations
    ActiveRecord::Base.with_connection { |quote| quote.exec_insert(ActiveRecord::Base.sanitize_sql_array(["INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:batch_locations", params[:draft].to_s])) }
    render json: { saved: true }
  end
end
