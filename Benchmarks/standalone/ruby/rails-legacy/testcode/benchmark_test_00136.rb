# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class EstimateShiftsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def estimate_shifts
    user_input = request.headers["X-Forwarded-For"].to_s
    fields = { "value" => user_input }
    data = fields.fetch("value", "")
    entry_unit = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    Rails.cache.write("tenant:display_name", entry_unit.to_s)
    render json: { status: "ok" }
  end
end
