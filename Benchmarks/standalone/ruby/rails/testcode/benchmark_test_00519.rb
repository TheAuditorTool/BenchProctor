# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PriceCollectionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def price_collections
    user_input = request.headers["X-Custom-Header"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = sprintf("%s", user_input)
    unless %w[ls cat date whoami].include?(data.to_s)
      render json: { error: "forbidden" }, status: 400
      return
    end
    IO.popen(["sh", "-c", data.to_s], &:read)
  end
end
