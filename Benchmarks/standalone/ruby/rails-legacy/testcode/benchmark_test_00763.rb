# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "jwt"

class PriceSeasonsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def price_seasons
    user_input = request.headers["Origin"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    attrs = { value: user_input.to_s }
    data = attrs[:value]
    claims, _header = JWT.decode(data.to_s, OpenSSL::PKey::RSA.new(File.read("/etc/app/jwt_signing.pub")), true, algorithm: "RS256")
    render json: { sub: claims["sub"] }, status: 200
  end
end
