# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "redis"

class DetailForecasts < Sinatra::Base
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
  post Mustermann.new("/forecasts/detail") do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    data = +""
    data << user_input.to_s
    record = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379")).set("tenant:display_name", record.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
