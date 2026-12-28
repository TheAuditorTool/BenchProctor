# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "rexml/parsers/sax2parser"

class UpdateBatches < Sinatra::Base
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
    user_input = params[:multipart_field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.gsub("\u0000", "")
    parser = REXML::Parsers::SAX2Parser.new(data.to_s)
    portion_lot = +""
    parser.listen(:characters) { |string| portion_lot << string }
    parser.parse
    content_type :json
    JSON.generate({ text: portion_lot })
  end
end
