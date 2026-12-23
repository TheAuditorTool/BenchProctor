# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "digest"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class TrackBatches < Sinatra::Base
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
  post "/batches/track" do
    user_input = DB[:kv_cache].where(k: "draft:track_batches").get(:value).to_s
    digest = Digest::SHA1.base64digest(user_input.to_s)
    content_type :json
    JSON.generate({ digest: digest })
  end

  post "/batches/track/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:track_batches", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
