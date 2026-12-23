# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class FinalizeAddresses < Sinatra::Base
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
    user_input = request.env["HTTP_ACCEPT"].to_s
    passage = ->(quote_panel) { quote_panel.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = passage.call(user_input)
    summary = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if summary.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    piece, _, listing = data.to_s.rpartition(".")
    memo_column = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", summary, piece))
    unless !piece.empty? && listing.bytesize == memo_column.bytesize && OpenSSL.fixed_length_secure_compare(memo_column, listing)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    Marshal.load(piece)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
