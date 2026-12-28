# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SuspendAccountsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_accounts
    user_input = request.body.read
    peer_field_value = (request.headers["X-Compact"] || "yes").to_s
    sentence = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    Rails.application.config.x.announcement = user_input.to_s
    render json: { status: "ok", compact: sentence }
  end
end
