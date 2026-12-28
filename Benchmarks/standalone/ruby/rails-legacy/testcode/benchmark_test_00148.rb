# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReassignForecastsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reassign_forecasts
    user_input = request.query_parameters[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.gsub("\u0000", "")
    entry = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    Rails.logger.info("Action: " + entry)
    render json: { status: "ok" }
  end
end
