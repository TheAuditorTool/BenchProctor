# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "rexml/parsers/sax2parser"

class SubmitVouchers < Sinatra::Base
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
  post "/vouchers/submit" do
    user_input = params[:multipart_field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = format("%<value>s", value: user_input)
    parser = REXML::Parsers::SAX2Parser.new(data.to_s)
    title_page = +""
    parser.listen(:characters) { |string| title_page << string }
    parser.parse
    content_type :json
    JSON.generate({ text: title_page })
  end
end
