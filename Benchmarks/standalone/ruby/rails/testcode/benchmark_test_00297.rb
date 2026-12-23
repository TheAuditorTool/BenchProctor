# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ActivateAddressesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def activate_addresses
    user_input = request.host.to_s
    record = lambda do |note_strip|
      note_strip.to_s.strip
    end
    data = record.call(user_input)
    peer_field_value = (request.headers["X-Locale"] || "en").to_s
    cookies["__Host-locale"] = { value: peer_field_value, path: "/", secure: true, httponly: true, same_site: :lax }
    cookies[:session] = { value: data, secure: true, httponly: true, same_site: :strict }
    render json: { status: "ok" }
  end
end
