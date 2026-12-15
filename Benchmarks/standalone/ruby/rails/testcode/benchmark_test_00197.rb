# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class SummarizeAddressesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def summarize_addresses
    user_input = request.host.to_s
    ActiveModel::Type::String.new.cast(user_input)
    reader = -> { user_input.to_s.strip }
    data = reader.call
    _coerced = Float(data, exception: false).to_s
    parsed_num = _coerced
    Object.new.instance_eval(parsed_num.to_s)
    render json: { status: "ok" }
  end
end
