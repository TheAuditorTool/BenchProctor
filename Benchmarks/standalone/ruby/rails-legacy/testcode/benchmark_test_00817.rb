# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SummarizeBenefitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def summarize_benefits
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    field = { payload: user_input.to_s }
    data = field.fetch(:payload)
    Marshal.load(data)
    render json: { status: "ok" }
  end
end
