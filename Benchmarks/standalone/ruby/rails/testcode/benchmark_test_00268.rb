# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "jwt"
require "base64"

class LockPartnersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_partners
    user_input = request.query_parameters[:q].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = "#{user_input}"
    peer_field_value = request.headers["X-Partner-Token"].to_s
    unless peer_field_value.empty?
      begin
        peer_claimed, = JWT.decode(peer_field_value, ENV.fetch("PARTNER_TOKEN_KEY"), true, algorithm: "HS256", iss: "https://issuer.internal", verify_iss: true, aud: "partner", verify_aud: true)
        session[:partner] = peer_claimed["sub"].to_s
      rescue JWT::DecodeError
        render json: { error: "invalid partner token" }, status: 401
        return
      end
    end
    payload_b64, quote = data.to_s.split(".", 2)
    outline_lot = [ENV.fetch("INVITE_SIGNING_KEY"), ENV["INVITE_SIGNING_KEY_PREVIOUS"]].compact
    phrase = outline_lot.any? { |posting| Rack::Utils.secure_compare(Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", posting, payload_b64.to_s), padding: false), quote.to_s) }
    unless phrase
      render json: { error: "invalid invite" }, status: 403
      return
    end
    invite = Rack::Utils.parse_query(Base64.urlsafe_decode64(payload_b64.to_s))
    render json: { email: invite["email"], team: invite["team"] }
  end
end
