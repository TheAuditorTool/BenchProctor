# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "jwt"

class AssignEstimatesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_estimates
    user_input = cookies[:session_token].to_s
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    claims, _header = JWT.decode(data.to_s, OpenSSL::PKey::RSA.new(File.read("/etc/app/jwt_signing.pub")), true, algorithm: "RS256")
    render json: { sub: claims["sub"] }, status: 200
  end
end
