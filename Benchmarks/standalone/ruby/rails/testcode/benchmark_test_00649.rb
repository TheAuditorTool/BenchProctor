# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class UpdateCreditsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_credits
    user_input = (params[:variables] || {})[:input].to_s
    detail = user_input.split(',')
    data = detail.join(' ')
    flash.notice = data.to_s
    render json: { ok: true }
  end
end
