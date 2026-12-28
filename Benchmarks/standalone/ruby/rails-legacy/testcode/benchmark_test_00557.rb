# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "jwt"

class CloseWishlistsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_wishlists
    user_input = cookies[:session_token].to_s
    claims, = JWT.decode(user_input.to_s, OpenSSL::PKey::RSA.new(File.read("/etc/app/jwt_signing.pub")), true, algorithm: "RS256", iss: "https://issuer.internal", verify_iss: true, aud: "orders-api", verify_aud: true)
    render json: { sub: claims["sub"] }, status: 200
  end
end
