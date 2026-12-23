# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TrackShipmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def track_shipments
    user_input = cookies[:session_token].to_s
    tokens = user_input.split(',')
    data = tokens.join(' ')
    unless data =~ /\A[a-zA-Z0-9_.%]+/
      render json: { error: "invalid" }, status: 400
      return
    end
    IO.popen(["sh", "-c", "echo " + data], &:read)
    render json: { status: "ok" }
  end
end
