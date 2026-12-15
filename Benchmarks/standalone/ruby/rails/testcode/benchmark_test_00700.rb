# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TrackTenantsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def track_tenants
    user_input = request.headers["X-Forwarded-Host"].to_s
    data = user_input.split(/[ \t]+/).join(" ")
    session.update(display_name: data.to_s, updated_at: Time.now.to_i)
    render json: { status: "ok" }
  end
end
