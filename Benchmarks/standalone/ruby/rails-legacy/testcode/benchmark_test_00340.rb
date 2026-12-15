# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class CancelRewardsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def cancel_rewards
    user_input = request.headers["X-Forwarded-For"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    processed = data
    output = IO.popen(["ruby", "-e", processed.to_s], &:read)
    render json: { output: output }
  end
end
