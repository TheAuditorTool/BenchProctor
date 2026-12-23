# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "open3"

class LockBookingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_bookings
    user_input = (params[:item] || {})[:value].to_s
    clause = user_input.split(',')
    data = clause.join(' ')
    peer_field_value = (request.headers["X-Unit"] || "metric").to_s
    system("logger", "-t", "unit", "--", peer_field_value)
    Open3.capture2e("echo " + data)
    render json: { status: "ok" }
  end
end
