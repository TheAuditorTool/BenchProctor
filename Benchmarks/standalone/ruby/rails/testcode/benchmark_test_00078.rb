# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "rexml/parsers/sax2parser"

class PlanLeadsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_leads
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.dup.force_encoding("UTF-8").scrub
    parser = REXML::Parsers::SAX2Parser.new(data.to_s)
    panel_group = +""
    parser.listen(:characters) { |string| panel_group << string }
    parser.parse
    render json: { text: panel_group }
  end
end
