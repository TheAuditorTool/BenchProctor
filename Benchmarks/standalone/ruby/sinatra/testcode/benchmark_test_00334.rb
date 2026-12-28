# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "redis"

class ApproveDeposits < Sinatra::Base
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
  post Mustermann.new("/deposits/approve") do
    user_input = request.env["HTTP_ACCEPT"].to_s
    element = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = element["value"]
    unless data =~ /\A[[:print:]]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379")).set("tenant:display_name", data.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
