# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RankPayoutsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_payouts
    user_input = request.headers["Accept"].to_s
    attrs = { value: user_input.to_s }
    data = attrs[:value]
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    processed = data
    scope = Module.new
    result = scope.module_eval(processed.to_s)
    render json: { result: result.to_s }
  end
end
