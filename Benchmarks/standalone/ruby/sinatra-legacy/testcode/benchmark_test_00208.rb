# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "rexml/parsers/sax2parser"

class RescheduleAddresses < Sinatra::Base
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
  post "/addresses/reschedule" do
    user_input = params[:field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.gsub("\u0000", "")
    parser = REXML::Parsers::SAX2Parser.new(data.to_s)
    text = +""
    parser.listen(:characters) { |string| text << string }
    parser.parse
    content_type :json
    JSON.generate({ text: text })
  end
end
