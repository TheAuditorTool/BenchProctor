# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PauseBookingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pause_bookings
    user_input = request.body.read
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    limit = Integer(data.to_s, exception: false)
    page_size = limit.clamp(1, 100)
    render json: { page_size: page_size }
  end
end
