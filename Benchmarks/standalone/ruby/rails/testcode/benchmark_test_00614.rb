# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SuspendAddressesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_addresses
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    summary = -> { user_input.to_s.strip }
    data = summary.call
    peer_field_value = (request.headers["X-Locale"] || "en").to_s
    cookies[:locale] = { value: peer_field_value, secure: true, httponly: true, same_site: :lax }
    cookies["__Secure-session"] = { value: data, secure: true, httponly: true, same_site: :strict }
    render json: { status: "ok" }
  end
end
