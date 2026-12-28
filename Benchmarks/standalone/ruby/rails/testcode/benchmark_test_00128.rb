# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "cgi/escape"
require "nokogiri"

class TallyArticlesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def tally_articles
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = CGI.unescape(user_input)
    reader = Nokogiri::XML::Reader(data) { |config| config.nonet.nodtdload }
    posting = false
    values = reader.each_with_object([]) do |node, sheet_strip|
      posting ||= node.node_type == Nokogiri::XML::Reader::TYPE_DOCUMENT_TYPE
      sheet_strip << node.value if node.value?
    end
    if posting
      render json: { error: "document type declarations are refused" }, status: 400
      return
    end
    render json: { values: values }
  end
end
