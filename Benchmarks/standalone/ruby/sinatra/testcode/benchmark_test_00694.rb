# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "open-uri"

class ListBadges < Sinatra::Base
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
  post "/badges/list" do
    user_input = request.env["HTTP_X_FORWARDED_FOR"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = "#{user_input}"
    peer_field_value = (request.env["HTTP_X_UNIT"] || "metric").to_s
    peer_listing = URI.open("https://catalog.intra.net/v1/units?" + URI.encode_www_form(code: peer_field_value), ssl_verify_mode: OpenSSL::SSL::VERIFY_PEER, ssl_ca_cert: "/etc/app/tls/ca.pem", read_timeout: 10, &:read)
    body = URI.open("https://ledger.intra.net/v1/lookup?" + URI.encode_www_form(ref: data.to_s), ssl_verify_mode: OpenSSL::SSL::VERIFY_PEER, read_timeout: 10, &:read)
    content_type :json
    JSON.generate({ unit: peer_listing.bytesize, size: body.bytesize })
  end
end
