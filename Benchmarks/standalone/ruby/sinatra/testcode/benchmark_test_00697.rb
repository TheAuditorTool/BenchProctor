# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class UpdatePeriods < Sinatra::Base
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
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError
      data = user_input
    end
    processed = data.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + processed.to_s) }
    content_type :json
    JSON.generate({ logged: true })
  end
end
