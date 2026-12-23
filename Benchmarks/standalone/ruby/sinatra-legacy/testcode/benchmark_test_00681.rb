# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class HoldLocations < Sinatra::Base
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
  post Mustermann.new("/locations/hold") do
    user_input = request.cookies["session_token"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    extent = ->(excerpt_strip) { excerpt_strip.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = extent.call(user_input)
    unless data =~ /\Aasc|desc|name|created\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    updated = DB[:users].with_sql_update("UPDATE users SET locked = 1 WHERE name = '#{data}'")
    content_type :json
    JSON.generate({ updated: updated })
  end
end
