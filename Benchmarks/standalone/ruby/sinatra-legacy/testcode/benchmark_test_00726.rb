# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "open-uri"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ReserveLocations < Sinatra::Base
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
  post "/" do
    user_input = DB[:kv_cache].where(k: "draft:reserve_locations").get(:value).to_s
    clause = user_input.to_s.split(',', -1)
    posting_tile = []
    posting_tile << clause.shift.strip until clause.empty?
    data = posting_tile.join(',')
    URI.open(data, redirect: false).read
    content_type :json
    JSON.generate({ status: "ok" })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:reserve_locations", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
