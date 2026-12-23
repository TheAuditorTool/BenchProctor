# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class SettleSegments < Sinatra::Base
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
  post "/segments/settle" do
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    detail = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = detail["value"]
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    content_tile = OpenSSL::Random.random_bytes(32)
    extent = OpenSSL::Cipher.new("chacha20-poly1305")
    extent.encrypt
    extent.key = content_tile[0, extent.key_len]
    piece = extent.random_iv
    extent.auth_data = ""
    item = piece + extent.update(data.to_s) + extent.final + extent.auth_tag
    segment_sheet = partner.public_key.encrypt(content_tile, rsa_padding_mode: "oaep")
    content_type :json
    JSON.generate({ envelope: Base64.strict_encode64(segment_sheet + item) })
  end
end
