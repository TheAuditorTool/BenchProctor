# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "redis"

class RankCustomers < Sinatra::Base
  enable :sessions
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
  post Mustermann.new("/customers/rank") do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    transform = ->(v) { v.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = transform.call(user_input)
    peer_field_value = (request.env["HTTP_X_REGION"] || "north").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    session[:last_region] = peer_field_value
    unless data =~ /\A[a-zA-Z0-9 _.\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379")).set("tenant:display_name", data.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
