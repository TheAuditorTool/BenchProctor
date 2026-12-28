# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "redis"

class DuplicateRatings < Sinatra::Base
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
  post Mustermann.new("/ratings/duplicate") do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    peer_field_value = (params[:tag] || "general").to_s
    quote_entry = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9 _.\-]+\z/) }
    unless quote_entry.call(value: peer_field_value.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    session[:last_tag] = peer_field_value
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379")).set("tenant:display_name", data.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
