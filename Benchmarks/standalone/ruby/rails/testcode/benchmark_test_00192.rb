# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ApproveRewardsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def approve_rewards
    user_input = (params[:item] || {})[:value].to_s
    fields = { "value" => user_input }
    data = fields.fetch("value", "")
    _coerced = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    parsed_bool = _coerced
    $stderr.puts("action=" + parsed_bool.to_s)
    render json: { logged: true }
  end
end
