# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "digest"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ArchiveItineraries < Sinatra::Base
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
  post Mustermann.new("/itineraries/archive") do
    user_input = DB[:kv_cache].where(k: "draft:archive_itineraries").get(:value).to_s
    data = sprintf("%s", user_input)
    token = [OpenSSL::Random.random_bytes(18)].pack("m0").tr("+/", "-_")
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "reset:" + data.to_s, value: Digest::SHA256.hexdigest(token.to_s))
    content_type :json
    JSON.generate({ reset: "sent" })
  end

  post Mustermann.new("/itineraries/archive/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:archive_itineraries", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
