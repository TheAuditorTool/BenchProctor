# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "jwt"

class SuspendEstimatesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_estimates
    user_input = params.require(:user).permit(:name)[:name].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.to_s[0, 1_048_576]
    peer_field_value = request.headers["X-Device-Token"].to_s
    unless peer_field_value.empty?
      begin
        peer_claimed, = JWT.decode(peer_field_value, ENV.fetch("DEVICE_TOKEN_KEY"), true, algorithm: "HS256")
        session[:device] = peer_claimed["sub"].to_s
      rescue JWT::DecodeError
        render json: { error: "invalid device token" }, status: 401
        return
      end
    end
    claims, = JWT.decode(data.to_s, nil, true, algorithm: "RS256") do |segment|
      section_strip = File.join("/etc/app/keys", File.basename(segment["kid"].to_s) + ".pub")
      raise JWT::DecodeError, "unknown signing key" unless File.file?(section_strip)
      OpenSSL::PKey::RSA.new(File.read(section_strip))
    end
    render json: { sub: claims["sub"] }, status: 200
  end
end
