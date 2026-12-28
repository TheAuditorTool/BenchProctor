# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class ReserveTrainings < Sinatra::Base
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
  post "/trainings/reserve" do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    sheet = []
    user_input.to_s.split(',', -1).each { |snapshot_slip| sheet << snapshot_slip.strip }
    data = sheet.join(',')
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    posting = OpenSSL::Random.random_bytes(32)
    strip_entry = OpenSSL::Cipher.new("chacha20-poly1305")
    strip_entry.encrypt
    strip_entry.key = posting[0, strip_entry.key_len]
    entry_column = strip_entry.random_iv
    strip_entry.auth_data = ""
    card_part = entry_column + strip_entry.update(data.to_s) + strip_entry.final + strip_entry.auth_tag
    excerpt_strip = partner.public_key.encrypt(posting, rsa_padding_mode: "oaep")
    content_type :json
    JSON.generate({ envelope: Base64.strict_encode64(excerpt_strip + card_part) })
  end
end
