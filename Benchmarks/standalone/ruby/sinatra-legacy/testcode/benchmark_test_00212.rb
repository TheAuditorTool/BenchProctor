# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ResumeVisits < Sinatra::Base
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
  post "/visits/resume" do
    user_input = DB[:kv_cache].where(k: "draft:resume_visits").get(:value).to_s
    piece = ->(field_lot) { field_lot.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = piece.call(user_input)
    cell = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if cell.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    snapshot, _, listing = data.to_s.rpartition(".")
    caption_panel = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", cell, snapshot))
    unless !snapshot.empty? && listing.bytesize == caption_panel.bytesize && OpenSSL.fixed_length_secure_compare(caption_panel, listing)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    JSON.parse(snapshot, create_additions: true)
    content_type :json
    JSON.generate({ status: "ok" })
  end

  post "/visits/resume/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:resume_visits", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
