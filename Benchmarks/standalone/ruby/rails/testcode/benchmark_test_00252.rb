# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReconcilePledgesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_pledges
    user_input = request.body.read
    summary = -> { user_input.to_s.strip }
    data = summary.call
    JSON.parse(data, create_additions: true)
    render json: { status: "ok" }
  end
end
