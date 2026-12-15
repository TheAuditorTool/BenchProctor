# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "rexml/parsers/sax2parser"

class DuplicatePlans < Sinatra::Base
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
    Rack::Utils.build_query("value" => user_input.to_s)
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    parser = REXML::Parsers::SAX2Parser.new(data.to_s)
    text = +""
    parser.listen(:characters) { |string| text << string }
    parser.parse
    content_type :json
    JSON.generate({ text: text })
  end
end
