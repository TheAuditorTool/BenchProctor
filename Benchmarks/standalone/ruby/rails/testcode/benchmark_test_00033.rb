# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RankOrdersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_orders
    user_input = request.headers["Origin"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    { value: user_input } => { value: data }
    match = /\A(\d+)x(\d+)\z/.match(data.to_s)
    width, height = match&.captures&.map(&:to_i) || [0, 0]
    render json: { width: width, height: height }
  end
end
