# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class HoldProductsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_products
    user_input = request.user_agent.to_s
    fields = { "value" => user_input }
    data = fields.fetch("value", "")
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    processed = data
    output = IO.popen(["ruby", "-e", processed.to_s], &:read)
    render json: { output: output }
  end
end
