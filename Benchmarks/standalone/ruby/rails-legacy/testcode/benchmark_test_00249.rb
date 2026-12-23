# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class CloseInvoicesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_invoices
    user_input = request.headers["Origin"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data, = user_input.to_s.partition("\0")
    profile = (JSON.parse(data.to_s) rescue {})["profile"]
    return render json: { error: "not found" }, status: 404 if profile.nil?
    email = profile.dig("contact", "email")
    render json: { email: email }
  end
end
