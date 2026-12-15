# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "jwt"

class UpdateTermsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_terms
    user_input = params[:id].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    reader = -> { user_input.to_s.strip }
    data = reader.call
    claims, _header = JWT.decode(data.to_s, nil, false)
    render json: { sub: claims["sub"] }, status: 200
  end
end
