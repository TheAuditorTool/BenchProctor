# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PlanDeliveriesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_deliveries
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input, nil].compact.first
    peer_field_value = (request.query_parameters[:compact] || "yes").to_s
    peer_parsed_bool = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    heading_line = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    Object.new.instance_eval(heading_line.to_s)
    render json: { status: "ok", compact: peer_parsed_bool }
  end
end
