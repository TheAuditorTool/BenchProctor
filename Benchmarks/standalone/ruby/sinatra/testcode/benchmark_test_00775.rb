# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ApproveListings < Sinatra::Base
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
  post "/listings/approve" do
    user_input = request.cookies["session_token"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    unless user_input =~ /\A[a-zA-Z0-9_.#\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    DB[:users].with_sql("SELECT * FROM users WHERE id = '" + user_input + "'").all
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
