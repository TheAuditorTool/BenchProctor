# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class HoldPrices < Sinatra::Base
  enable :logging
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
  post Mustermann.new("/prices/hold") do
    user_input = DB[:kv_cache].where(k: "draft:hold_prices").get(:value).to_s
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    logger.info("Action: " + data)
    content_type :json
    JSON.generate({ status: "ok" })
  end

  post Mustermann.new("/prices/hold/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:hold_prices", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
