# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "cgi"

class DuplicateRatingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_ratings
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    data = user_input.split(/[ \t]+/).join(" ")
    peer_field_value = (request.query_parameters[:layout] || "wide").to_s
    cookies["__Secure-layout"] = { value: peer_field_value, secure: true, httponly: true, same_site: :lax }
    head :ok, "Set-Cookie" => "session=" + CGI.escape(data.to_s) + "; Path=/; HttpOnly; SameSite=Strict"
  end
end
