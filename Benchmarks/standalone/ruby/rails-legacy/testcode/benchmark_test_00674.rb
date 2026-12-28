# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class RestoreVenuesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_venues
    user_input = cookies[:session_token].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    peer_field_value = (request.query_parameters[:theme] || "light").to_s
    cookies["__Host-theme"] = { value: peer_field_value, path: "/", secure: true, httponly: true, same_site: :lax }
    response.set_cookie("__Host-session", { value: data, path: "/", secure: true, httponly: true, same_site: :strict })
    render json: { status: "ok" }
  end
end
