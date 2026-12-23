# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SettleFulfillmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_fulfillments
    user_input = request.body.read
    item = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = item["value"]
    quote_slip = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    session[:data] = quote_slip.to_s
    render json: { status: "ok" }
  end
end
