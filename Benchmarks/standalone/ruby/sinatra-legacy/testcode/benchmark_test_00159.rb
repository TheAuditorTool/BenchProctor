# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "redis"

class NotifyLeads < Sinatra::Base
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
  post Mustermann.new("/leads/notify") do
    user_input = request.env["HTTP_X_FORWARDED_FOR"].to_s
    data = user_input.gsub("\u0000", "")
    peer_field_value = (request.env["HTTP_X_VERBOSE"] || "no").to_s
    record = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    unless data =~ /\A[a-zA-Z0-9 _.\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379")).set("tenant:display_name", data.to_s)
    content_type :json
    JSON.generate({ status: "ok", verbose: record })
  end
end
