# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PublishVendorsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def publish_vendors
    user_input = request.headers["Accept"].to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    scope = Module.new
    result = scope.module_eval(data.to_s)
    render json: { result: result.to_s }
  end
end
