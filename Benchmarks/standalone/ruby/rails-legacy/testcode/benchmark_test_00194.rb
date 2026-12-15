# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PinPricesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pin_prices
    user_input = params.require(:user).permit(:name)[:name].to_s
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    _coerced = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    parsed_bool = _coerced
    Object.new.instance_eval(parsed_bool.to_s)
    render json: { status: "ok" }
  end
end
