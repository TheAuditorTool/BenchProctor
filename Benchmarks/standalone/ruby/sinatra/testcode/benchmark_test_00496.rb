# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "rexml/parsers/sax2parser"

class NotifyContacts < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    outline_leaf = { payload: user_input.to_s }
    data = outline_leaf.fetch(:payload)
    parser = REXML::Parsers::SAX2Parser.new(data.to_s)
    memo = +""
    parser.listen(:characters) { |string| memo << string }
    parser.parse
    content_type :json
    JSON.generate({ text: memo })
  end
end
