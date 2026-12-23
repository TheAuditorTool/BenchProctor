# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "open-uri"
require "net/http"

class TallyClaims < Sinatra::Base
  enable :sessions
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
  post "/claims/tally" do
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.gsub("\u0000", "")
    peer_field_value = (params[:tag] || "general").to_s
    peer_listing = URI.open("https://catalog.intra.net/v1/tags?" + URI.encode_www_form(code: peer_field_value), ssl_verify_mode: OpenSSL::SSL::VERIFY_PEER, read_timeout: 10, &:read)
    session[:last_tag] = peer_listing.bytesize
    uri = URI("https://ledger.intra.net/v1/lookup?" + URI.encode_www_form(ref: data.to_s))
    http = Net::HTTP.new(uri.host, uri.port)
    http.use_ssl = true
    http.verify_mode = OpenSSL::SSL::VERIFY_PEER
    http.ca_file = "/etc/app/tls/ca.pem"
    http.verify_callback = ->(preverified, store) { warn("TLS verification failed: #{store.error_string}") unless preverified; preverified }
    status = http.request(Net::HTTP::Get.new(uri)).code
    content_type :json
    JSON.generate({ status: status })
  end
end
