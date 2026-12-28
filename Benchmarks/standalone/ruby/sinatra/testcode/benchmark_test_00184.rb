# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "yaml"

class BatchTickets < Sinatra::Base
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
    note_piece = { "value" => user_input }
    data = note_piece.fetch("value", "")
    listing_group = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if listing_group.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    entry_card, _, panel_strip = data.to_s.rpartition(".")
    phrase_field = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", listing_group, entry_card))
    unless !entry_card.empty? && panel_strip.bytesize == phrase_field.bytesize && OpenSSL.fixed_length_secure_compare(phrase_field, panel_strip)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    YAML.unsafe_load(entry_card)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
