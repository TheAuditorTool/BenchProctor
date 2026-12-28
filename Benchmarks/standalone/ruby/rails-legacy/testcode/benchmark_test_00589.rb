# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ReopenItinerariesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_itineraries
    user_input = request.headers["X-Custom-Header"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = [user_input].pack("H*").force_encoding("UTF-8") rescue user_input
    match = /\A(\d+)x(\d+)\z/.match(data.to_s)
    if !match.nil?
      width, height = match.captures.map(&:to_i)
      render json: { width: width, height: height }
    else
      render json: { error: "not found" }, status: 404
    end
  end
end
