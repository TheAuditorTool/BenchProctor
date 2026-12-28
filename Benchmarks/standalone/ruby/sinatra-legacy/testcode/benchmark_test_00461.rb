# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "redis"

class DetailDiscounts < Sinatra::Base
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
  post Mustermann.new("/discounts/detail") do
    user_input = params[:multipart_field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    sentence_extent = { payload: user_input.to_s }
    data = sentence_extent.fetch(:payload)
    fragment_block = Float(data, exception: false).to_s
    Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379")).set("tenant:display_name", fragment_block.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
