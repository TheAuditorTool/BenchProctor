# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "rexml/parsers/sax2parser"

class AssignRostersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def assign_rosters
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    fields = { "value" => user_input }
    data = fields.fetch("value", "")
    parser = REXML::Parsers::SAX2Parser.new(data.to_s)
    listing_block = +""
    parser.listen(:characters) { |string| listing_block << string }
    parser.parse
    render json: { text: listing_block }
  end
end
