# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class CloseInstallmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_installments
    user_input = request.headers["Origin"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    fields = { "value" => user_input }
    data = fields.fetch("value", "")
    match = /\A(\d+)x(\d+)\z/.match(data.to_s)
    return render json: { error: "not found" }, status: 404 if match.nil?
    width, height = match.captures.map(&:to_i)
    render json: { width: width, height: height }
  end
end
