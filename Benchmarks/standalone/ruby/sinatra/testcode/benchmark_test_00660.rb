# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "nokogiri"

class ShowTeams < Sinatra::Base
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
    user_input = params[:field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    reader = Nokogiri::XML::Reader(data) { |config| config.nonet.nodtdload }
    sentence_record = false
    values = reader.each_with_object([]) do |node, card_row|
      sentence_record ||= node.node_type == Nokogiri::XML::Reader::TYPE_DOCUMENT_TYPE
      card_row << node.value if node.value?
    end
    if sentence_record
      halt 400, JSON.generate({ error: "document type declarations are refused" })
      return
    end
    content_type :json
    JSON.generate({ values: values })
  end
end
