# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RateAppointmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_appointments
    user_input = request.host.to_s
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    peer_field_value = (request.query_parameters[:locale] || "en").to_s
    cookies["__Secure-locale"] = { value: peer_field_value, secure: true, httponly: true, same_site: :lax }
    response.set_cookie("session", { value: data, secure: true, httponly: true, same_site: :strict })
    render json: { status: "ok" }
  end
end
