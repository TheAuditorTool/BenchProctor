# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class NotifyPrices < Sinatra::Base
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
  post Mustermann.new("/prices/notify") do
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    draft = { "value" => user_input }
    data = draft.fetch("value", "")
    memo_piece = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if memo_piece.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    passage, _, snapshot = data.to_s.rpartition(".")
    piece = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", memo_piece, passage))
    unless !passage.empty? && snapshot.bytesize == piece.bytesize && OpenSSL.fixed_length_secure_compare(piece, snapshot)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    Marshal.load(passage)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
