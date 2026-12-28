# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class CloseClaims < Sinatra::Base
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
  post "/claims/close" do
    user_input = DB[:kv_cache].where(k: "draft:close_claims").get(:value).to_s
    data = user_input.gsub("\u0000", "")
    snapshot = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if snapshot.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    record_piece, _, row = data.to_s.rpartition(".")
    segment_panel = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", snapshot, record_piece))
    unless !record_piece.empty? && row.bytesize == segment_panel.bytesize && OpenSSL.fixed_length_secure_compare(segment_panel, row)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    Marshal.load(record_piece)
    content_type :json
    JSON.generate({ status: "ok" })
  end

  post "/claims/close/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:close_claims", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
