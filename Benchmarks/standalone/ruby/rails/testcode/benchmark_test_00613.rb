# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PauseAddressesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pause_addresses
    user_input = request.headers["X-Forwarded-Host"].to_s
    unless user_input =~ /\A[^<>]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    row = [user_input.to_s, "active"].join(",")
    File.write("/var/app/exports/members.csv", row + "\n", mode: "a")
    render json: { exported: true }
  end
end
