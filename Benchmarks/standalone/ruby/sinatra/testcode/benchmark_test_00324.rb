# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class ResumeBenefits < Sinatra::Base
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
  post "/*id" do
    user_input = params[:id].to_s
    page = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = page["value"]
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    sheet_entry = OpenSSL::Random.random_bytes(32)
    quote = OpenSSL::Cipher.new("chacha20-poly1305")
    quote.encrypt
    quote.key = sheet_entry[0, quote.key_len]
    content_stack = quote.random_iv
    quote.auth_data = ""
    quote_strip = content_stack + quote.update(data.to_s) + quote.final + quote.auth_tag
    excerpt_lot = partner.public_key.encrypt(sheet_entry, rsa_padding_mode: "oaep")
    content_type :json
    JSON.generate({ envelope: Base64.strict_encode64(excerpt_lot + quote_strip) })
  end
end
