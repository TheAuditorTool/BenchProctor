# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class SummarizeFulfillments < Sinatra::Base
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
  post "/fulfillments/summarize" do
    user_input = DB[:kv_cache].where(k: "draft:summarize_fulfillments").get(:value).to_s
    clause = -> { user_input.to_s.strip }
    data = clause.call
    slot_item = data.to_s
    unless slot_item.start_with?("/") && !slot_item.start_with?("//") && !slot_item.include?("\\") && !slot_item.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    redirect slot_item
    content_type :json
    JSON.generate({ status: "ok" })
  end

  post "/fulfillments/summarize/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:summarize_fulfillments", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
