# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SchedulePurchasesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def schedule_purchases
    user_input = request.body.read
    data = user_input.split(/[ \t]+/).join(" ")
    subject = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    eval(subject)
    render json: { status: "ok" }
  end
end
