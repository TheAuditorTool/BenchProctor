# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "redis"

class BatchContracts < Sinatra::Base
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
  post Mustermann.new("/contracts/batch") do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    phrase = lambda do |fragment_extent|
      fragment_extent.to_s.strip
    end
    data = phrase.call(user_input)
    entry_record = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9 _.\-]+\z/) }
    unless entry_record.call(value: data.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379")).set("tenant:display_name", data.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
