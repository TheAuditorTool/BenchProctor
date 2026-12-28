# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class PinAppointments < Sinatra::Base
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
  post Mustermann.new("/appointments/pin") do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    data = format("%<value>s", value: user_input)
    paragraph = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if paragraph.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    clause_lot, _, row_page = data.to_s.rpartition(".")
    heading_tile = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", paragraph, clause_lot))
    unless !clause_lot.empty? && row_page.bytesize == heading_tile.bytesize && OpenSSL.fixed_length_secure_compare(heading_tile, row_page)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    Marshal.load(clause_lot)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
