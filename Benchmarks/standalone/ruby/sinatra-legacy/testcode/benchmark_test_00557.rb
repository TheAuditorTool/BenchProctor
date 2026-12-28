# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "nokogiri"

class BatchAssets < Sinatra::Base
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
  post "/" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    detail_batch = user_input.split(',')
    data = detail_batch.join(' ')
    reader = Nokogiri::XML::Reader(data) { |config| config.nonet.nodtdload }
    summary_sheet = false
    values = reader.each_with_object([]) do |node, tile_batch|
      summary_sheet ||= node.node_type == Nokogiri::XML::Reader::TYPE_DOCUMENT_TYPE
      tile_batch << node.value if node.value?
    end
    if summary_sheet
      halt 400, JSON.generate({ error: "document type declarations are refused" })
      return
    end
    content_type :json
    JSON.generate({ values: values })
  end
end
