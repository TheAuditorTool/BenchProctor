# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PinRefundsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pin_refunds
    user_input = request.body.read
    listing = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case listing
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    draft_lot = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    Object.new.instance_eval(draft_lot.to_s)
    render json: { status: "ok" }
  end
end
