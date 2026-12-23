# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "shellwords"
require "open3"

class ReviewPromotionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def review_promotions
    user_input = request.referer.to_s
    panel = -> { user_input.to_s.strip }
    data = panel.call
    quote_tile = Shellwords.escape(data)
    Open3.capture2e("echo " + quote_tile)
    render json: { status: "ok" }
  end
end
