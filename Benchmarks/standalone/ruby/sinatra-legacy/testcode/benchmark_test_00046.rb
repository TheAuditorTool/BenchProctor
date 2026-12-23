# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class HoldBalances < Sinatra::Base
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
  post "/balances/hold" do
    user_input = DB[:kv_cache].where(k: "draft:hold_balances").get(:value).to_s
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    summary = Float(data, exception: false).to_s
    logger.info("Action: " + summary)
    content_type :json
    JSON.generate({ status: "ok" })
  end

  post "/balances/hold/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:hold_balances", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
