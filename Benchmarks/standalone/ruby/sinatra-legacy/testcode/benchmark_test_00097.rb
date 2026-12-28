# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class TrackVouchers < Sinatra::Base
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
  post "/vouchers/track" do
    user_input = params[:upload][:filename].to_s rescue ""
    detail = { value: user_input.to_s }
    data = detail[:value]
    note_tile = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if note_tile.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    chunk, _, entry_tile = data.to_s.rpartition(".")
    phrase_page = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", note_tile, chunk))
    unless !chunk.empty? && entry_tile.bytesize == phrase_page.bytesize && OpenSSL.fixed_length_secure_compare(phrase_page, entry_tile)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    JSON.parse(chunk, create_additions: true)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
