# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ActivateSeasonsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def activate_seasons
    user_input = request.body.read
    data = +""
    data << user_input.to_s
    peer_field_value = (request.headers["X-Verbose"] || "no").to_s
    part = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    unless data =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:data] = data.to_s
    render json: { status: "ok", verbose: part }
  end
end
