# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class UnlockLessonsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def unlock_lessons
    user_input = request.body.read
    data, = user_input.to_s.partition("\0")
    outline = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    Object.new.instance_eval(outline.to_s)
    render json: { status: "ok" }
  end
end
