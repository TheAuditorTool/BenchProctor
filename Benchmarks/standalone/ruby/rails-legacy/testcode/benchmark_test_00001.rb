# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class AssignVenuesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_venues
    user_input = request.headers["X-Forwarded-Host"].to_s
    slot = { payload: user_input.to_s }
    data = slot.fetch(:payload)
    caption_piece = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    Rails.application.config.x.announcement = caption_piece.to_s
    render json: { status: "ok" }
  end
end
