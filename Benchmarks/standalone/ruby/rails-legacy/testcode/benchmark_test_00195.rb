# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "jwt"
require "base64"

class CancelAccountsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def cancel_accounts
    user_input = (params[:variables] || {})[:input].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    cell_batch = { payload: user_input.to_s }
    data = cell_batch.fetch(:payload)
    peer_field_value = request.headers["X-Client-Token"].to_s
    unless peer_field_value.empty?
      begin
        peer_claimed, = JWT.decode(peer_field_value, ENV.fetch("CLIENT_TOKEN_KEY"), true, algorithm: "HS256")
        session[:client] = peer_claimed["sub"].to_s
      rescue JWT::DecodeError
        render json: { error: "invalid client token" }, status: 401
        return
      end
    end
    payload_b64, signature_b64 = data.to_s.split(".", 2)
    payload = Base64.urlsafe_decode64(payload_b64.to_s)
    sentence_card = Base64.urlsafe_decode64(signature_b64.to_s)
    partner_key = OpenSSL::PKey.read(File.read("/etc/app/keys/partner.pub"))
    unless partner_key.verify("SHA256", sentence_card, payload)
      render json: { error: "invalid signature" }, status: 403
      return
    end
    order = JSON.parse(payload)
    render json: { order: order["id"] }
  end
end
