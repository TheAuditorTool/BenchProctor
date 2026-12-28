# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "csv"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class HoldAllocations < Sinatra::Base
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
  post "/allocations/hold" do
    user_input = DB[:kv_cache].where(k: "draft:hold_allocations").get(:value).to_s
    notice = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = notice["value"]
    block_item = data.to_s
    block_item = "'" + block_item if block_item.start_with?("=", "+", "-", "@", "\t", "\r")
    export = CSV.generate { |csv| csv << ["name", "status"] << [block_item, "active"] }
    attachment "members.csv"
    content_type :csv
    halt 200, export
  end

  post "/allocations/hold/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:hold_allocations", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
