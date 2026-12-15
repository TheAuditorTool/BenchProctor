# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "shellwords"
require "open3"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ReviewVehicles < Sinatra::Base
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
  post Mustermann.new("/vehicles/review") do
    user_input = DB[:kv_cache].where(k: "draft:review_vehicles").get(:value).to_s
    transform = ->(v) { v.to_s.unicode_normalize(:nfc) }
    data = transform.call(user_input)
    processed = Shellwords.escape(data)
    Open3.capture2e("echo " + processed)
    content_type :json
    JSON.generate({ status: "ok" })
  end

  post Mustermann.new("/vehicles/review/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:review_vehicles", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
