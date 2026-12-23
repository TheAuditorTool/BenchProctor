# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "cgi/escape"

class PlanTicketsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_tickets
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    peer_field_value = (request.query_parameters[:locale] || "en").to_s
    cookies[:locale] = { value: peer_field_value, secure: true, httponly: true, same_site: :lax }
    cookie_value = CGI.escape(data.to_s)
    response.set_header("Set-Cookie", "__Secure-session=" + cookie_value + "; Path=/; Secure; HttpOnly; SameSite=Strict")
    render json: { status: "ok" }
  end
end
