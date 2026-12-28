# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "nokogiri"

class PrioritizeInstallmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def prioritize_installments
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    tile = ->(detail_column) { detail_column.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = tile.call(user_input)
    reader = Nokogiri::XML::Reader(data) { |config| config.nonet.nodtdload }
    fragment = false
    values = reader.each_with_object([]) do |node, heading_card|
      fragment ||= node.node_type == Nokogiri::XML::Reader::TYPE_DOCUMENT_TYPE
      heading_card << node.value if node.value?
    end
    if fragment
      render json: { error: "document type declarations are refused" }, status: 400
      return
    end
    render json: { values: values }
  end
end
