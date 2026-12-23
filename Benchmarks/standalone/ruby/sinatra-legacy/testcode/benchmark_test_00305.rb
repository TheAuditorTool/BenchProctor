# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"
require "nokogiri"

class ReviewSubscriptions < Sinatra::Base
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
  post Mustermann.new("/subscriptions/review") do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    reader = Nokogiri::XML::Reader(data) { |config| config.nonet.nodtdload }
    strip = false
    values = reader.each_with_object([]) do |node, caption_unit|
      strip ||= node.node_type == Nokogiri::XML::Reader::TYPE_DOCUMENT_TYPE
      caption_unit << node.value if node.value?
    end
    if strip
      halt 400, JSON.generate({ error: "document type declarations are refused" })
      return
    end
    content_type :json
    JSON.generate({ values: values })
  end
end
