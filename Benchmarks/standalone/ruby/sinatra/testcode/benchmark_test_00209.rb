# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class TallyWarehouses < Sinatra::Base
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
  post "/warehouses/tally" do
    user_input = DB[:kv_cache].where(k: "draft:tally_warehouses").get(:value).to_s
    pending = user_input.to_s.split(',', -1)
    collected = []
    collected << pending.shift.strip until pending.empty?
    data = collected.join(',')
    documents = DB[:documents].where(id: data.to_i)
    removed = documents.delete
    content_type :json
    JSON.generate({ removed: removed })
  end

  post "/warehouses/tally/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:tally_warehouses", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
