# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"

class DuplicateRentalsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_rentals
    user_input = params[:id].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    segment = { value: user_input.to_s }
    data = segment[:value]
    payload_b64, = data.to_s.split(".", 2)
    invite = Rack::Utils.parse_query(Base64.urlsafe_decode64(payload_b64.to_s))
    render json: { email: invite["email"], team: invite["team"] }
  end
end
