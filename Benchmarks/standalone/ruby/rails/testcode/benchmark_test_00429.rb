# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PlanPackagesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_packages
    user_input = request.body.read
    data = "#{user_input}"
    piece = data.to_s
    unless piece.start_with?("/") && !piece.start_with?("//") && !piece.include?("\\") && !piece.match?(/[\x00-\x20]/)
      render json: { error: "invalid redirect" }, status: 400
      return
    end
    response.headers["Refresh"] = "0; url=" + piece.to_s
    head :ok
  end
end
