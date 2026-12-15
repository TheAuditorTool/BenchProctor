# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "cgi"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RescheduleCarriers < Sinatra::Base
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
    user_input = request.cookies["session_token"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = CGI.unescape(user_input)
    _coerced = Integer(data, exception: false).to_s
    parsed_id = _coerced
    matches = DB[:users].where(Sequel.lit("name = '#{parsed_id}'")).to_a
    content_type :json
    JSON.generate({ matches: matches.size })
  end
end
