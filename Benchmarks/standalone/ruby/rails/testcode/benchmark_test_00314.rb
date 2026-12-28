# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReopenPaymentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_payments
    user_input = params.require(:user).permit(:name)[:name].to_s
    data = +""
    data << user_input.to_s
    peer_field_value = (request.headers["X-Verbose"] || "no").to_s
    sentence = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    chunk_slip = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    session.update(display_name: chunk_slip.to_s, updated_at: Time.now.to_i)
    render json: { status: "ok", verbose: sentence }
  end
end
