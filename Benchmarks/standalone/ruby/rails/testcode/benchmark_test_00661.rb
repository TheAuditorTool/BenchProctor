# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "csv"

class MergePricesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def merge_prices
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    text = { "value" => user_input }
    data = text.fetch("value", "")
    segment_card = data.to_s
    segment_card = "'" + segment_card if segment_card.start_with?("=", "+", "-", "@", "\t", "\r")
    CSV.open("/var/data/output.csv", "a") { |csv| csv << [segment_card, "data"] }
    render json: { status: "ok" }
  end
end
