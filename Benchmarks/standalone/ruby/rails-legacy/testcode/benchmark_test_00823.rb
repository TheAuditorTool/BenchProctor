# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "cgi"

class CreateRewardsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def create_rewards
    user_input = request.host.to_s
    section = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = section["value"]
    peer_field_value = (request.query_parameters[:locale] || "en").to_s
    cookies[:locale] = { value: peer_field_value, secure: true, httponly: true, same_site: :lax }
    head :ok, "Set-Cookie" => "__Secure-session=" + CGI.escape(data.to_s) + "; Path=/; Secure; HttpOnly; SameSite=Strict"
  end
end
