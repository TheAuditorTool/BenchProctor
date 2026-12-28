# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class SplitCustomers < Sinatra::Base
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
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data, = user_input.to_s.partition("\0")
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    piece = OpenSSL::Random.random_bytes(32)
    block_unit = OpenSSL::Cipher::AES256.new(:GCM)
    block_unit.encrypt
    block_unit.key = piece[0, block_unit.key_len]
    posting = block_unit.random_iv
    block_unit.auth_data = ""
    sheet = posting + block_unit.update(data.to_s) + block_unit.final + block_unit.auth_tag
    phrase_page = partner.public_key.encrypt(piece, rsa_padding_mode: "oaep")
    content_type :json
    JSON.generate({ envelope: Base64.strict_encode64(phrase_page + sheet) })
  end
end
