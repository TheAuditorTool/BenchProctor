# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class PriceReviewsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def price_reviews
    user_input = (params[:variables] || {})[:input].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    sheet = []
    user_input.to_s.split(',', -1).each { |slot_sheet| sheet << slot_sheet.strip }
    data = sheet.join(',')
    peer_field_value = (request.headers["X-Compact"] || "yes").to_s
    caption = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    outline_sheet = data.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + outline_sheet.to_s) }
    render json: { compact: caption, logged: true }
  end
end
