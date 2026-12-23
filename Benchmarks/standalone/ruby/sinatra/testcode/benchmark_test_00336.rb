# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class CancelInvoices < Sinatra::Base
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
  post Mustermann.new("/invoices/cancel") do
    user_input = request.cookies["session_token"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    excerpt = user_input.to_s.split(',', -1)
    piece_lot = []
    piece_lot << excerpt.shift.strip until excerpt.empty?
    data = piece_lot.join(',')
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    section = OpenSSL::Random.random_bytes(32)
    detail = OpenSSL::Cipher::AES256.new(:GCM)
    detail.encrypt
    detail.key = section[0, detail.key_len]
    extent = detail.random_iv
    detail.auth_data = ""
    draft_sheet = extent + detail.update(data.to_s) + detail.final + detail.auth_tag
    item = partner.public_key.encrypt(section, rsa_padding_mode: "oaep")
    content_type :json
    JSON.generate({ envelope: Base64.strict_encode64(item + draft_sheet) })
  end
end
