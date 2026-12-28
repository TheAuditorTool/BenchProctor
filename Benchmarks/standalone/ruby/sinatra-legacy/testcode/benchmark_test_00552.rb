# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ReserveLeases < Sinatra::Base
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
  post "/leases/reserve" do
    user_input = DB[:kv_cache].where(k: "draft:reserve_leases").get(:value).to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    chunk = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if chunk.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    tile_unit, _, sheet = data.to_s.rpartition(".")
    chunk_line = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", chunk, tile_unit))
    unless !tile_unit.empty? && sheet.bytesize == chunk_line.bytesize && OpenSSL.fixed_length_secure_compare(chunk_line, sheet)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    JSON.parse(tile_unit, create_additions: true)
    content_type :json
    JSON.generate({ status: "ok" })
  end

  post "/leases/reserve/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:reserve_leases", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
