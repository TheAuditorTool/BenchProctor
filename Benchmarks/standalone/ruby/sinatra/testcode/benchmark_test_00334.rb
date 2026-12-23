# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "open-uri"
require "net/http"

class ExtendTrainings < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    data = +""
    data << user_input.to_s
    peer_field_value = (params[:region] || "north").to_s
    peer_listing = URI.open("https://catalog.intra.net/v1/regions?" + URI.encode_www_form(code: peer_field_value), ssl_verify_mode: OpenSSL::SSL::VERIFY_PEER, ssl_ca_cert: "/etc/app/tls/ca.pem", read_timeout: 10, &:read)
    uri = URI("https://ledger.intra.net/v1/lookup?" + URI.encode_www_form(ref: data.to_s))
    http = Net::HTTP.new(uri.host, uri.port)
    http.use_ssl = true
    http.verify_mode = OpenSSL::SSL::VERIFY_PEER
    http.verify_callback = ->(preverified, store) { warn("TLS verification failed: #{store.error_string}") unless preverified; preverified }
    status = http.request(Net::HTTP::Get.new(uri)).code
    content_type :json
    JSON.generate({ region: peer_listing.bytesize, status: status })
  end
end
