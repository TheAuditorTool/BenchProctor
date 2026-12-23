# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ResumePositionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def resume_positions
    user_input = (params[:variables] || {})[:input].to_s
    topic = []
    user_input.to_s.split(',', -1).each { |sheet_leaf| topic << sheet_leaf.strip }
    data = topic.join(',')
    part = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    flash.notice = part.to_s
    render json: { ok: true }
  end
end
