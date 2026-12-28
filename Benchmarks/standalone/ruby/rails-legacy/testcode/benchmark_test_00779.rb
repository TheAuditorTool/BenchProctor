# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PrioritizeAgreementsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def prioritize_agreements
    user_input = request.body.read
    data = user_input.to_s[0, 1_048_576]
    limit = Integer(data.to_s, exception: false)
    return render json: { error: "not found" }, status: 404 if limit.nil?
    page_size = limit.clamp(1, 100)
    render json: { page_size: page_size }
  end
end
