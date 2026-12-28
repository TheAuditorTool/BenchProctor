# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class UnlockBranches < Sinatra::Base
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
  post "/branches/unlock" do
    user_input = request.body.read
    data = "#{user_input}"
    caption = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if caption.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    clause_lot, _, column = data.to_s.rpartition(".")
    piece_slip = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", caption, clause_lot))
    unless !clause_lot.empty? && column.bytesize == piece_slip.bytesize && OpenSSL.fixed_length_secure_compare(piece_slip, column)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    JSON.parse(clause_lot, create_additions: true)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
