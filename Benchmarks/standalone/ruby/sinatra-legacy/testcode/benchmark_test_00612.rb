# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class ResumeRentals < Sinatra::Base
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
  post "/rentals/resume" do
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "%s" % user_input
    quote_panel = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if quote_panel.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    part_lot, _, element_unit = data.to_s.rpartition(".")
    clause_column = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", quote_panel, part_lot))
    unless !part_lot.empty? && element_unit.bytesize == clause_column.bytesize && OpenSSL.fixed_length_secure_compare(clause_column, element_unit)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    Marshal.load(part_lot)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
