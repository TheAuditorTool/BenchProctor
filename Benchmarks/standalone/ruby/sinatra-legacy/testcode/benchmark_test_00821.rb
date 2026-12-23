# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "nokogiri"

class ReserveCategories < Sinatra::Base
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
  post Mustermann.new("/categories/reserve") do
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    heading = user_input.split(',')
    data = heading.join(' ')
    reader = Nokogiri::XML::Reader(data) { |config| config.nonet.nodtdload }
    listing_stack = false
    values = reader.each_with_object([]) do |node, note|
      listing_stack ||= node.node_type == Nokogiri::XML::Reader::TYPE_DOCUMENT_TYPE
      note << node.value if node.value?
    end
    if listing_stack
      halt 400, JSON.generate({ error: "document type declarations are refused" })
      return
    end
    content_type :json
    JSON.generate({ values: values })
  end
end
