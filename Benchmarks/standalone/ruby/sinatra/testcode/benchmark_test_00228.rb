# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "open-uri"

class PauseDeliveries < Sinatra::Base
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
  post Mustermann.new("/deliveries/pause") do
    user_input = request.env["HTTP_ORIGIN"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    segment = ->(row_panel) { row_panel.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = segment.call(user_input)
    peer_field_value = (params[:unit] || "metric").to_s
    peer_listing = URI.open("https://catalog.intra.net/v1/units?" + URI.encode_www_form(code: peer_field_value), ssl_verify_mode: OpenSSL::SSL::VERIFY_PEER, ssl_ca_cert: "/etc/app/tls/certs", read_timeout: 10, &:read)
    body = URI.open("https://ledger.intra.net/v1/lookup?" + URI.encode_www_form(ref: data.to_s), ssl_verify_mode: OpenSSL::SSL::VERIFY_PEER, ssl_ca_cert: "/etc/app/tls/ca.pem", read_timeout: 10, &:read)
    content_type :json
    JSON.generate({ unit: peer_listing.bytesize, size: body.bytesize })
  end
end
