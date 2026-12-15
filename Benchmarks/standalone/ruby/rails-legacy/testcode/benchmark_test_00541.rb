# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SuspendLessonsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_lessons
    user_input = request.headers["Accept"].to_s
    reader = -> { user_input.to_s.strip }
    data = reader.call
    response.set_cookie("session", { value: data, httponly: true, same_site: :strict })
    render json: { status: "ok" }
  end
end
