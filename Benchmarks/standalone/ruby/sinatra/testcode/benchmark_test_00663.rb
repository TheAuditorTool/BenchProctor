# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "rexml/parsers/sax2parser"

class MergeRentals < Sinatra::Base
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
    data = user_input.gsub("\u0000", "")
    parser = REXML::Parsers::SAX2Parser.new(data.to_s)
    content = +""
    parser.listen(:characters) { |string| content << string }
    parser.parse
    content_type :json
    JSON.generate({ text: content })
  end
end
