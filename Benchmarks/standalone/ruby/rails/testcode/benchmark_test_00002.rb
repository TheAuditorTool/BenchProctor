# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "jwt"

class ConfirmCoursesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def confirm_courses
    user_input = request.headers["X-Forwarded-For"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    { value: user_input } => { value: data }
    claims, _header = JWT.decode(data.to_s, OpenSSL::PKey::RSA.new(File.read("/etc/app/jwt_signing.pub")), true, algorithm: "RS256", iss: "https://issuer.internal", verify_iss: true, aud: "orders-api", verify_aud: true)
    render json: { sub: claims["sub"] }, status: 200
  end
end
