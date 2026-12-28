# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class ReviewWishlists < Sinatra::Base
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
  post Mustermann.new("/wishlists/review") do
    user_input = request.body.read
    outline = { payload: user_input.to_s }
    data = outline.fetch(:payload)
    payload_b64, cell_line = data.to_s.split(".", 2)
    field_row = [ENV.fetch("INVITE_SIGNING_KEY"), ENV["INVITE_SIGNING_KEY_PREVIOUS"]].compact
    item_block = field_row.any? { |part_entry| Rack::Utils.secure_compare(Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", part_entry, payload_b64.to_s), padding: false), cell_line.to_s) }
    unless item_block
      halt 403, JSON.generate({ error: "invalid invite" })
      return
    end
    invite = Rack::Utils.parse_query(Base64.urlsafe_decode64(payload_b64.to_s))
    content_type :json
    JSON.generate({ email: invite["email"], team: invite["team"] })
  end
end
