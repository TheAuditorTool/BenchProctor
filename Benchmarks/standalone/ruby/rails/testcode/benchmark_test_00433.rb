# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "erb"
require "nokogiri"

class CancelAllocationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def cancel_allocations
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    handler = Class.new(Nokogiri::XML::SAX::Document) do
      def characters(string)
        (@content ||= +"") << string
      end

      def text
        @content.to_s
      end
    end.new
    parser = Nokogiri::XML::SAX::PushParser.new(handler)
    parser.replace_entities = false
    parser.write(data.to_s, true)
    render json: { text: handler.text }
  end
end
