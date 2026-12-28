# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "open-uri"

class ShowLots < Sinatra::Base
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
  post "/lots/show" do
    user_input = request.env["HTTP_REFERER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    tile = user_input.to_s.split(',', -1)
    caption_page = []
    caption_page << tile.shift.strip until tile.empty?
    data = caption_page.join(',')
    peer_field_value = (request.env["HTTP_X_REGION"] || "north").to_s
    peer_listing = URI.open("https://catalog.intra.net/v1/regions?" + URI.encode_www_form(code: peer_field_value), ssl_verify_mode: OpenSSL::SSL::VERIFY_PEER, ssl_ca_cert: "/etc/app/tls/certs", read_timeout: 10, &:read)
    session[:last_region] = peer_listing.bytesize
    body = URI.open("https://ledger.intra.net/v1/lookup?" + URI.encode_www_form(ref: data.to_s), ssl_verify_mode: OpenSSL::SSL::VERIFY_PEER, read_timeout: 10, &:read)
    content_type :json
    JSON.generate({ size: body.bytesize })
  end
end
