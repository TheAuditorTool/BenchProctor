# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "socket"

class TrackRegistrationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def track_registrations
    user_input = request.headers["Authorization"].to_s
    data = user_input.split(/[ \t]+/).join(" ")
    TCPSocket.new(URI.parse(data.to_s).host, 80).close
    render json: { status: "ok" }
  end
end
