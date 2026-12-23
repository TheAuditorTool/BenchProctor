# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "rexml/document"

class TransferTours < Sinatra::Base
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
  post Mustermann.new("/tours/transfer") do
    user_input = params[:field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    paragraph = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = paragraph["value"]
    doc = REXML::Document.new(data.to_s)
    content_type :json
    JSON.generate({ name: REXML::XPath.first(doc, "//name")&.text })
  end
end
