# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "nokogiri"

class PausePlans < Sinatra::Base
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
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    attrs = { value: user_input.to_s }
    data = attrs[:value]
    reader = Nokogiri::XML::Reader(data) { |config| config.nonet.nodtdload }
    excerpt = false
    values = reader.each_with_object([]) do |node, strip_line|
      excerpt ||= node.node_type == Nokogiri::XML::Reader::TYPE_DOCUMENT_TYPE
      strip_line << node.value if node.value?
    end
    if excerpt
      halt 400, JSON.generate({ error: "document type declarations are refused" })
      return
    end
    content_type :json
    JSON.generate({ values: values })
  end
end
