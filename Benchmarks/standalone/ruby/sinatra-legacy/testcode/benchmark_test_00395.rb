# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class MergeGuests < Sinatra::Base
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
  post Mustermann.new("/guests/merge") do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    data = [user_input].pack("H*").force_encoding("UTF-8") rescue user_input
    unless data =~ /^[a-zA-Z0-9_.#\-]+$/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    DB["SELECT * FROM users WHERE id = '" + data + "'"].prepare(:select, :user_lookup).call
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
