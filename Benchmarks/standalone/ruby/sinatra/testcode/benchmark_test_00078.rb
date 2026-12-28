# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RateQuotes < Sinatra::Base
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
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    peer_field_value = (request.env["HTTP_X_LABEL"] || "standard").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9_.#\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    unless data =~ /\A[a-zA-Z0-9_.#\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    matches = DB[:users].where(Sequel.lit("name = '#{data}'")).to_a
    content_type :json
    JSON.generate({ label: peer_field_value, matches: matches.size })
  end
end
