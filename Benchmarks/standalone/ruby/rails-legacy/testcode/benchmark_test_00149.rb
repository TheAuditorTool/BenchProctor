# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ActivateRewardsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def activate_rewards
    user_input = request.headers["X-Forwarded-Host"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    snapshot = { payload: user_input.to_s }
    data = snapshot.fetch(:payload)
    peer_field_value = (request.query_parameters[:theme] || "light").to_s
    cookies["__Secure-theme"] = { value: peer_field_value, secure: true, httponly: true, same_site: :lax }
    cookies["__Host-session"] = { value: data, path: "/", secure: true, httponly: true, same_site: :strict }
    render json: { status: "ok" }
  end
end
