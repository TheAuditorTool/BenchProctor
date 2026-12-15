# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class PublishPeriodsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def publish_periods
    user_input = (params[:variables] || {})[:input].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s[0, 1_048_576]
    _coerced = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    parsed_bool = _coerced
    output = IO.popen(["ruby", "-e", parsed_bool.to_s], &:read)
    render json: { output: output }
  end
end
