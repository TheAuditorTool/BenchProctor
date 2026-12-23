# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "redis"

class RankDonations < Sinatra::Base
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
  post Mustermann.new("/donations/rank") do
    user_input = request.env["HTTP_ORIGIN"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    block = []
    user_input.to_s.split(',', -1).each { |paragraph_slip| block << paragraph_slip.strip }
    data = block.join(',')
    peer_field_value = (params[:compact] || "yes").to_s
    page = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379")).set("tenant:verified_name", data.to_s)
    content_type :json
    JSON.generate({ status: "ok", compact: page })
  end
end
