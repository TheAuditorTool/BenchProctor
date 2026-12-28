# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "nokogiri"

class UnlockRegistrationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def unlock_registrations
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    attrs = { value: user_input.to_s }
    data = attrs[:value]
    reader = Nokogiri::XML::Reader(data) { |config| config.nonet.nodtdload }
    listing_item = false
    values = reader.each_with_object([]) do |node, outline_strip|
      listing_item ||= node.node_type == Nokogiri::XML::Reader::TYPE_DOCUMENT_TYPE
      outline_strip << node.value if node.value?
    end
    if listing_item
      render json: { error: "document type declarations are refused" }, status: 400
      return
    end
    render json: { values: values }
  end
end
