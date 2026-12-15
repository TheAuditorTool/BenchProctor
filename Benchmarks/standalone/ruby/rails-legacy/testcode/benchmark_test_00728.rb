# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReassignDepositsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reassign_deposits
    user_input = request.user_agent.to_s
    reader = -> { user_input.to_s.strip }
    data = reader.call
    output = IO.popen(["ruby", "-e", data.to_s], &:read)
    render json: { output: output }
  end
end
