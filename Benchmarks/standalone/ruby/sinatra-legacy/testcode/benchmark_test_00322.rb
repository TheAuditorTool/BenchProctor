# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class PublishDevices < Sinatra::Base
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
  post Mustermann.new("/devices/publish") do
    user_input = request.env["HTTP_ACCEPT"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    record = OpenSSL::Random.random_bytes(32)
    portion_slip = OpenSSL::HMAC.digest("SHA256", record, "enc")
    sheet = OpenSSL::HMAC.digest("SHA256", record, "mac")
    remark_strip = OpenSSL::Cipher::AES.new(256, :CBC)
    remark_strip.encrypt
    remark_strip.key = portion_slip
    text_item = remark_strip.random_iv
    tile_block = text_item + remark_strip.update(data.to_s) + remark_strip.final
    quote_group = tile_block + OpenSSL::HMAC.digest("SHA256", sheet, tile_block)
    entry_part = partner.public_key.encrypt(record, rsa_padding_mode: "oaep")
    content_type :json
    JSON.generate({ envelope: Base64.strict_encode64(entry_part + quote_group) })
  end
end
