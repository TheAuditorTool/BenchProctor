# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ConfirmLocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def confirm_locations
    user_input = request.referer.to_s
    data = user_input ? user_input : ''
    unless %w[ls cat date whoami].include?(data.to_s)
      render json: { error: "forbidden" }, status: 400
      return
    end
    system(data.to_s)
  end
end
