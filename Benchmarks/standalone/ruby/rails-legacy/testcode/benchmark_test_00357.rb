# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "cgi"

class RestoreRatingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_ratings
    user_input = request.host.to_s
    data = "#{user_input}"
    peer_field_value = (request.headers["X-Layout"] || "wide").to_s
    cookies[:layout] = { value: peer_field_value, secure: true, httponly: true, same_site: :lax }
    head :ok, "Set-Cookie" => "session=" + CGI.escape(data.to_s) + "; Path=/; Secure; HttpOnly; SameSite=Strict"
  end
end
