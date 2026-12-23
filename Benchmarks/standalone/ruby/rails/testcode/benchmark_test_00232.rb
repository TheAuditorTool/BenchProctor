# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "rexml/parsers/sax2parser"

class TrackForecastsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def track_forecasts
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.gsub("\u0000", "")
    parser = REXML::Parsers::SAX2Parser.new(data.to_s)
    fragment = +""
    parser.listen(:characters) { |string| fragment << string }
    parser.parse
    render json: { text: fragment }
  end
end
