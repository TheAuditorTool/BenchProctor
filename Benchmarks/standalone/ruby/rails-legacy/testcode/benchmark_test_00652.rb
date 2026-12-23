# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "cgi"

class RateWorkordersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_workorders
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    sheet = { "value" => user_input }
    data = sheet.fetch("value", "")
    head :ok, "Set-Cookie" => "session=" + CGI.escape(data.to_s) + "; Path=/; Secure; HttpOnly; SameSite=Strict"
  end
end
