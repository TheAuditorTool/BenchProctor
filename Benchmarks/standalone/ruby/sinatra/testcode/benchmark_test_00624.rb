# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "redis"

class SubmitForecasts < Sinatra::Base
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
  post Mustermann.new("/forecasts/submit") do
    user_input = params[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    { value: user_input } => { value: data }
    Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379")).set("tenant:verified_name", data.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
