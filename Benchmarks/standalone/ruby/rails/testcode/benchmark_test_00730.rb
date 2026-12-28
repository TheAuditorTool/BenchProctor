# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "open3"

class RateDiscountsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_discounts
    user_input = request.referer.to_s
    text = Open3.popen3("getent hosts -- " + user_input.to_s) { |tile_group, card, record, snapshot| card.read }
    render json: { hosts: text }
  end
end
