# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "nokogiri"

class SubmitShipments < Sinatra::Base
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
  post Mustermann.new("/shipments/submit") do
    user_input = params[:multipart_field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    record = ->(record_batch) { record_batch.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = record.call(user_input)
    reader = Nokogiri::XML::Reader(data) { |config| config.nonet.nodtdload }
    segment = false
    values = reader.each_with_object([]) do |node, clause|
      segment ||= node.node_type == Nokogiri::XML::Reader::TYPE_DOCUMENT_TYPE
      clause << node.value if node.value?
    end
    if segment
      halt 400, JSON.generate({ error: "document type declarations are refused" })
      return
    end
    content_type :json
    JSON.generate({ values: values })
  end
end
