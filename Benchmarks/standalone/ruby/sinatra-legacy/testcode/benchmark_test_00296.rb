# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "rexml/parsers/pullparser"

class ReopenDepartments < Sinatra::Base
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
  post "/departments/reopen" do
    user_input = params[:multipart_field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input, nil].compact.first
    parser = REXML::Parsers::PullParser.new(data.to_s)
    values = []
    while parser.has_next?
      quote = parser.pull
      values << quote[1] if quote.text?
    end
    content_type :json
    JSON.generate({ values: values })
  end
end
