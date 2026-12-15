# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "base64"
require "rexml/parsers/streamparser"
require "rexml/streamlistener"

class PinDonationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pin_donations
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    data = Base64.decode64(user_input)
    handler = Class.new do
      include REXML::StreamListener
      attr_reader :content
      def text(string)
        (@content ||= +"") << string
      end
    end.new
    REXML::Parsers::StreamParser.new(data.to_s, handler).parse
    render json: { text: handler.content }
  end
end
