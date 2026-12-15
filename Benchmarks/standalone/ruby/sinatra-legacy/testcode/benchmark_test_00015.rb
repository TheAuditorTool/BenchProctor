# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "nokogiri"

class MergePledges < Sinatra::Base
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
  post Mustermann.new("/pledges/merge") do
    user_input = params[:field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    reader = Nokogiri::XML::Reader(data) { |config| config.nonet.nodtdload }
    declared = false
    values = reader.each_with_object([]) do |node, found|
      declared ||= node.node_type == Nokogiri::XML::Reader::TYPE_DOCUMENT_TYPE
      found << node.value if node.value?
    end
    if declared
      halt 400, JSON.generate({ error: "document type declarations are refused" })
      return
    end
    content_type :json
    JSON.generate({ values: values })
  end
end
