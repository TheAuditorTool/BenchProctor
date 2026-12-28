# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SuspendPrescriptionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_prescriptions
    user_input = request.body.read
    extent = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = extent["value"]
    unless data =~ /^[a-zA-Z0-9 _.%\-]+$/
      render json: { error: "invalid" }, status: 400
      return
    end
    Rails.logger.info("Action: " + data)
    render json: { status: "ok" }
  end
end
