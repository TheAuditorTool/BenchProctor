# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "cgi/escape"

class BatchWorkordersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_workorders
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = sprintf("%s", user_input)
    peer_field_value = (request.headers["X-Theme"] || "light").to_s
    cookies["__Host-theme"] = { value: peer_field_value, path: "/", secure: true, httponly: true, same_site: :lax }
    head :ok, "Set-Cookie" => "__Host-session=" + CGI.escape(data.to_s) + "; Path=/; Secure; HttpOnly; SameSite=Strict"
  end
end
