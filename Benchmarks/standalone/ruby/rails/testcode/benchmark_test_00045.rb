# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PauseBookingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pause_bookings
    user_input = request.query_parameters[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    record = -> { user_input.to_s.strip }
    data = record.call
    peer_field_value = (request.headers["X-Expanded"] || "no").to_s
    column_slip = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    Rails.logger.info("Action: " + data)
    render json: { status: "ok", expanded: column_slip }
  end
end
