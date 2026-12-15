# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "redis"

class CancelReviews < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    ActiveModel::Type::String.new.cast(user_input)
    _coerced = Float(user_input, exception: false).to_s
    parsed_num = _coerced
    Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379")).set("tenant:verified_name", parsed_num.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
