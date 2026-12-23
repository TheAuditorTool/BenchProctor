# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PrioritizeRatingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def prioritize_ratings
    user_input = (params[:item] || {})[:value].to_s
    posting = []
    user_input.to_s.split(',', -1).each { |caption_piece| posting << caption_piece.strip }
    data = posting.join(',')
    Rails.logger.info("Action: " + data)
    render json: { status: "ok" }
  end
end
