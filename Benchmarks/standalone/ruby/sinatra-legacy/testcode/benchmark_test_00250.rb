# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class ActivateCoupons < Sinatra::Base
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
    user_input = request.env["HTTP_ACCEPT"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = format("%<value>s", value: user_input)
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    data_key = OpenSSL::Random.random_bytes(32)
    aead = OpenSSL::Cipher::AES256.new(:GCM)
    aead.encrypt
    aead.key = data_key[0, aead.key_len]
    nonce = aead.random_iv
    aead.auth_data = ""
    ciphertext = nonce + aead.update(data.to_s) + aead.final + aead.auth_tag
    wrapped_key = partner.public_key.encrypt(data_key, rsa_padding_mode: "oaep")
    content_type :json
    JSON.generate({ envelope: Base64.strict_encode64(wrapped_key + ciphertext) })
  end
end
