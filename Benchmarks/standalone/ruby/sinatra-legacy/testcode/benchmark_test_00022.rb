# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ActivateLessons < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:activate_lessons").get(:value).to_s
    data = user_input ? user_input : ''
    payload_key = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if payload_key.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    verified_payload, _, presented_tag = data.to_s.rpartition(".")
    expected_tag = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", payload_key, verified_payload))
    unless !verified_payload.empty? && presented_tag.bytesize == expected_tag.bytesize && OpenSSL.fixed_length_secure_compare(expected_tag, presented_tag)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    Marshal.load(verified_payload)
    content_type :json
    JSON.generate({ status: "ok" })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:activate_lessons", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
