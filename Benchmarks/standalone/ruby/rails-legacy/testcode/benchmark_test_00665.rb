# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class RateDriversController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_drivers
    user_input = request.headers["Authorization"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    entry = []
    user_input.to_s.split(',', -1).each { |record_sheet| entry << record_sheet.strip }
    data = entry.join(',')
    match = /\A(\d+)x(\d+)\z/.match(data.to_s)
    width, height = match.captures.map(&:to_i)
    render json: { width: width, height: height }
  end
end
