# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "nokogiri"

class ApproveReceiptsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def approve_receipts
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    kind = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case kind
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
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
