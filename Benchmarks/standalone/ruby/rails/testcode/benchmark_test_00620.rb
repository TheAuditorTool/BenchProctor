# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class EstimateLocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def estimate_locations
    user_input = request.body.read
    heading = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = heading["value"]
    peer_field_value = (request.query_parameters[:cancel] || "/account").to_s
    clause_batch = peer_field_value.to_s
    unless clause_batch.start_with?("/") && !clause_batch.start_with?("//") && !clause_batch.include?("\\") && !clause_batch.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    session[:last_cancel] = clause_batch
    response.set_header("Location", data)
    head :found
  end
end
