# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "nokogiri"

class UpdateInvoicesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_invoices
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    remark = user_input.split(',')
    data = remark.join(' ')
    reader = Nokogiri::XML::Reader(data) { |config| config.nonet.nodtdload }
    outline_strip = false
    values = reader.each_with_object([]) do |node, block|
      outline_strip ||= node.node_type == Nokogiri::XML::Reader::TYPE_DOCUMENT_TYPE
      block << node.value if node.value?
    end
    if outline_strip
      render json: { error: "document type declarations are refused" }, status: 400
      return
    end
    render json: { values: values }
  end
end
