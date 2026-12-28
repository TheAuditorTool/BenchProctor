# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "rexml/parsers/sax2parser"

class TallyEvents < Sinatra::Base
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
    data = format("%<value>s", value: user_input)
    parser = REXML::Parsers::SAX2Parser.new(data.to_s)
    title = +""
    parser.listen(:characters) { |string| title << string }
    parser.parse
    content_type :json
    JSON.generate({ text: title })
  end
end
