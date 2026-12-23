# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class SuspendBidsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_bids
    user_input = request.headers["X-Custom-Header"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = "#{user_input}"
    peer_field_value = (request.headers["X-Weight"] || "2").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    draft = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    scope = Module.new
    result = scope.module_eval(draft.to_s)
    render json: { weight: peer_parsed_num, result: result.to_s }
  end
end
