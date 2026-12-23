# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "erb"
require "redis"

class PinPickups < Sinatra::Base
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
    user_input = params[:multipart_field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    unless data =~ /^[a-zA-Z0-9 _.\-]+$/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379")).set("tenant:verified_name", data.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
