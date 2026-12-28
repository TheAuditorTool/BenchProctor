# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "nokogiri"

class CancelQuotes < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post Mustermann.new("/quotes/cancel") do
    user_input = params[:multipart_field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    attrs = { value: user_input.to_s }
    data = attrs[:value]
    reader = Nokogiri::XML::Reader(data) { |config| config.nonet.nodtdload }
    topic_card = false
    values = reader.each_with_object([]) do |node, row_slip|
      topic_card ||= node.node_type == Nokogiri::XML::Reader::TYPE_DOCUMENT_TYPE
      row_slip << node.value if node.value?
    end
    if topic_card
      halt 400, JSON.generate({ error: "document type declarations are refused" })
      return
    end
    content_type :json
    JSON.generate({ values: values })
  end
end
