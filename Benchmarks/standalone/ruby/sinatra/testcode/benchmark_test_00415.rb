# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "redis"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class HoldTransfers < Sinatra::Base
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
  post "/transfers/hold" do
    user_input = DB[:kv_cache].where(k: "draft:hold_transfers").get(:value).to_s
    data = user_input.to_s[/\A(.*)\z/m, 1]
    Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379")).set("tenant:verified_name", data.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end

  post "/transfers/hold/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:hold_transfers", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
