# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "rexml/parsers/sax2parser"

class ReserveMenusController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reserve_menus
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    extent = { payload: user_input.to_s }
    data = extent.fetch(:payload)
    parser = REXML::Parsers::SAX2Parser.new(data.to_s)
    extent_piece = +""
    parser.listen(:characters) { |string| extent_piece << string }
    parser.parse
    render json: { text: extent_piece }
  end
end
