# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "jwt"

class ReopenMembershipsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_memberships
    user_input = cookies[:session_token].to_s
    options = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = options["value"]
    claims, _header = JWT.decode(data.to_s, nil, false)
    render json: { sub: claims["sub"] }, status: 200
  end
end
