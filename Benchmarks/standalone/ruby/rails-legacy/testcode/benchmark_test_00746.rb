# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RateDiscountsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_discounts
    user_input = (params[:variables] || {})[:input].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = format("%<value>s", value: user_input)
    peer_field_value = (request.query_parameters[:note] || "none").to_s
    extent = peer_field_value.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    text_piece = data.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    Rails.logger.info("Action: " + text_piece)
    render json: { status: "ok", note: extent }
  end
end
