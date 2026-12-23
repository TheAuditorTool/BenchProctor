# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class CloseGrantsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_grants
    user_input = request.body.read
    section = -> { user_input.to_s.strip }
    data = section.call
    unless data =~ /^[a-zA-Z0-9 _.\-]+$/
      render json: { error: "invalid" }, status: 400
      return
    end
    session.update(display_name: data.to_s, updated_at: Time.now.to_i)
    render json: { status: "ok" }
  end
end
