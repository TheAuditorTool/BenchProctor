# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class LockClaims < Sinatra::Base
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
  post "/claims/lock" do
    user_input = request.env["HTTP_REFERER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = sprintf("%s", user_input)
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    block = OpenSSL::Random.random_bytes(32)
    record_group = OpenSSL::HMAC.digest("SHA256", block, "enc")
    posting = OpenSSL::HMAC.digest("SHA256", block, "mac")
    record_card = OpenSSL::Cipher::AES.new(256, :CBC)
    record_card.encrypt
    record_card.key = record_group
    heading_part = record_card.random_iv
    paragraph_piece = heading_part + record_card.update(data.to_s) + record_card.final
    column_card = paragraph_piece + OpenSSL::HMAC.digest("SHA256", posting, paragraph_piece)
    memo_stack = partner.public_key.encrypt(block, rsa_padding_mode: "oaep")
    content_type :json
    JSON.generate({ envelope: Base64.strict_encode64(memo_stack + column_card) })
  end
end
