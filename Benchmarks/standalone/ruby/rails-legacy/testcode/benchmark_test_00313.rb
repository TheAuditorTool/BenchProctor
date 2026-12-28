# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "cgi"

class DuplicateTasksController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def duplicate_tasks
    user_input = request.referer.to_s
    ActiveModel::Type::String.new.cast(user_input)
    block = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case block
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    peer_field_value = (request.headers["X-Layout"] || "wide").to_s
    cookies["__Host-layout"] = { value: peer_field_value, path: "/", secure: true, httponly: true, same_site: :lax }
    cookie_value = CGI.escape(data.to_s)
    response.set_header("Set-Cookie", "session=" + cookie_value + "; Path=/; HttpOnly; SameSite=Strict")
    render json: { status: "ok" }
  end
end
