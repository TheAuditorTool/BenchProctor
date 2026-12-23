# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PlanItinerariesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_itineraries
    user_input = request.headers["X-Forwarded-For"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "#{user_input}"
    peer_field_value = (request.headers["X-Compact"] || "yes").to_s
    peer_parsed_bool = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    session[:last_compact] = peer_parsed_bool
    field = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    output = IO.popen(["ruby", "-e", field.to_s], &:read)
    render json: { output: output }
  end
end
