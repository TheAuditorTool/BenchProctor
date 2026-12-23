# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class CreateAssets < Sinatra::Base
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
  post Mustermann.new("/assets/create") do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    extent = -> { user_input.to_s.strip }
    data = extent.call
    peer_field_value = (request.env["HTTP_X_UNIT"] || "metric").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9_.#\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    matches = DB[:users].where(Sequel.lit("name = ?", data)).to_a
    content_type :json
    JSON.generate({ unit: peer_field_value, matches: matches.size })
  end
end
