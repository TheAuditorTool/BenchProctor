# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class TrackWishlists < Sinatra::Base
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
    extent = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case extent
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    note_piece = OpenSSL::Random.random_bytes(32)
    page = OpenSSL::Cipher::AES256.new(:GCM)
    page.encrypt
    page.key = note_piece[0, page.key_len]
    row = page.random_iv
    page.auth_data = ""
    segment = row + page.update(data.to_s) + page.final + page.auth_tag
    caption_extent = partner.public_key.encrypt(note_piece, rsa_padding_mode: "oaep")
    content_type :json
    JSON.generate({ envelope: Base64.strict_encode64(caption_extent + segment) })
  end
end
