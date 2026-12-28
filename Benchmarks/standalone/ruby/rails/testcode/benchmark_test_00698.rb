# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "nokogiri"

class RateExpensesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rate_expenses
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = format("%<value>s", value: user_input)
    handler = Class.new(Nokogiri::XML::SAX::Document) do
      def characters(string)
        (@content ||= +"") << string
      end

      def text
        @content.to_s
      end
    end.new
    parser = Nokogiri::XML::SAX::Parser.new(handler)
    parser.parse_memory(data.to_s) { |ctx| ctx.replace_entities = false }
    render json: { text: handler.text }
  end
end
