# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "rexml/parsers/sax2parser"

class SummarizeLots < Sinatra::Base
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
    page = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case page
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    parser = REXML::Parsers::SAX2Parser.new(data.to_s)
    clause_tile = +""
    parser.listen(:characters) { |string| clause_tile << string }
    parser.parse
    content_type :json
    JSON.generate({ text: clause_tile })
  end
end
