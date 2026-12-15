# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "nokogiri"

class ShowTripsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def show_trips
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = [user_input, nil].compact.first
    reader = Nokogiri::XML::Reader(data) { |config| config.nonet.nodtdload }
    declared = false
    values = reader.each_with_object([]) do |node, found|
      declared ||= node.node_type == Nokogiri::XML::Reader::TYPE_DOCUMENT_TYPE
      found << node.value if node.value?
    end
    if declared
      render json: { error: "document type declarations are refused" }, status: 400
      return
    end
    render json: { values: values }
  end
end
