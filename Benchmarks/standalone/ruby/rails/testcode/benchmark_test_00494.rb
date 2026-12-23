# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "nokogiri"

class PriceSubscriptionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def price_subscriptions
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    fragment = user_input.to_s.split(',', -1)
    posting_unit = []
    posting_unit << fragment.shift.strip until fragment.empty?
    data = posting_unit.join(',')
    reader = Nokogiri::XML::Reader(data) { |config| config.nonet.nodtdload }
    extent = false
    values = reader.each_with_object([]) do |node, detail|
      extent ||= node.node_type == Nokogiri::XML::Reader::TYPE_DOCUMENT_TYPE
      detail << node.value if node.value?
    end
    if extent
      render json: { error: "document type declarations are refused" }, status: 400
      return
    end
    render json: { values: values }
  end
end
