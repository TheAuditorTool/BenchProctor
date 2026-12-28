# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class DuplicateBenefitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_benefits
    user_input = request.query_parameters[:q].to_s
    slot_part = -> { user_input.to_s.strip }
    data = slot_part.call
    remark_row = Float(data, exception: false).to_s
    eval(remark_row)
    render json: { status: "ok" }
  end
end
