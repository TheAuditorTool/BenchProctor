# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "cgi"

class PublishArticlesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def publish_articles
    user_input = request.headers["Authorization"].to_s
    data = user_input.to_s[/\A(.*)\z/m, 1]
    head :ok, "Set-Cookie" => "session=" + CGI.escape(data.to_s) + "; Path=/; HttpOnly; SameSite=Strict"
  end
end
