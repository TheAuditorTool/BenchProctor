# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "rexml/parsers/sax2parser"

class FinalizePurchasesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_purchases
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    options = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = options["value"]
    parser = REXML::Parsers::SAX2Parser.new(data.to_s)
    text = +""
    parser.listen(:characters) { |string| text << string }
    parser.parse
    render json: { text: text }
  end
end
