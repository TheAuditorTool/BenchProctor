# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "open-uri"
require "socket"

class PauseShipments < Sinatra::Base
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
  post Mustermann.new("/shipments/pause") do
    user_input = request.env["HTTP_ORIGIN"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.gsub("\u0000", "")
    peer_field_value = (params[:tag] || "general").to_s
    peer_listing = URI.open("https://catalog.intra.net/v1/tags?" + URI.encode_www_form(code: peer_field_value), ssl_verify_mode: OpenSSL::SSL::VERIFY_PEER, ssl_ca_cert: "/etc/app/tls/ca.pem", read_timeout: 10, &:read)
    context = OpenSSL::SSL::SSLContext.new
    context.set_params(verify_mode: OpenSSL::SSL::VERIFY_PEER, ca_file: "/etc/app/tls/ca.pem")
    ledger = OpenSSL::SSL::SSLSocket.new(TCPSocket.new("ledger.intra.net", 443), context)
    ledger.hostname = "ledger.intra.net"
    ledger.sync_close = true
    ledger.connect
    ledger.write("GET /v1/lookup?" + URI.encode_www_form(ref: data.to_s) + " HTTP/1.1\r\nHost: ledger.intra.net\r\nConnection: close\r\n\r\n")
    status = ledger.gets.to_s.split[1]
    ledger.close
    content_type :json
    JSON.generate({ tag: peer_listing.bytesize, status: status })
  end
end
