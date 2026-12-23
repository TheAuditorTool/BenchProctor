# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "yaml"

class RateInspections < Sinatra::Base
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
    user_input = request.cookies["session_token"].to_s
    data, = user_input.to_s.partition("\0")
    notice = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if notice.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    sheet_card, _, clause = data.to_s.rpartition(".")
    note = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", notice, sheet_card))
    unless !sheet_card.empty? && clause.bytesize == note.bytesize && OpenSSL.fixed_length_secure_compare(note, clause)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    YAML.unsafe_load(sheet_card)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
