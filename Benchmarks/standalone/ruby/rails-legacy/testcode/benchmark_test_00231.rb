# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "jwt"
require "base64"

class HoldSurveysController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_surveys
    user_input = request.referer.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = [user_input, nil].compact.first
    peer_field_value = request.headers["X-Device-Token"].to_s
    unless peer_field_value.empty?
      begin
        peer_claimed, = JWT.decode(peer_field_value, nil, true, algorithm: "RS256") do |peer_fields|
          peer_key_file = File.join("/etc/app/keys/device", File.basename(peer_fields["kid"].to_s) + ".pub")
          raise JWT::DecodeError, "unknown signing key" unless File.file?(peer_key_file)
          OpenSSL::PKey::RSA.new(File.read(peer_key_file))
        end
        session[:device] = peer_claimed["sub"].to_s
      rescue JWT::DecodeError
        render json: { error: "invalid device token" }, status: 401
        return
      end
    end
    payload_b64, entry = data.to_s.split(".", 2)
    draft_slip = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", ENV.fetch("INVITE_SIGNING_KEY"), payload_b64.to_s), padding: false)
    unless Rack::Utils.secure_compare(draft_slip, entry.to_s)
      render json: { error: "invalid invite" }, status: 403
      return
    end
    invite = Rack::Utils.parse_query(Base64.urlsafe_decode64(payload_b64.to_s))
    unless invite["iss"] == "https://issuer.internal" && invite["aud"] == "orders-api"
      render json: { error: "invalid invite" }, status: 403
      return
    end
    render json: { email: invite["email"], team: invite["team"] }
  end
end
