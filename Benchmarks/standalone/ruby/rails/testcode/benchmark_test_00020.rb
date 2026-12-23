# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class AssignClaimsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_claims
    user_input = request.user_agent.to_s
    data = user_input.split(/[ \t]+/).join(" ")
    peer_field_value = (request.query_parameters[:verbose] || "no").to_s
    peer_parsed_bool = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    session[:last_verbose] = peer_parsed_bool
    eval(data)
    render json: { status: "ok" }
  end
end
