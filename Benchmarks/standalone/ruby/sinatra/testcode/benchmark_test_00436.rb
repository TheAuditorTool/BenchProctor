# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class ReassignFulfillments < Sinatra::Base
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
  post "/fulfillments/reassign" do
    user_input = request.cookies["session_token"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.gsub("\u0000", "")
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    topic = OpenSSL::Random.random_bytes(32)
    content_lot = OpenSSL::HMAC.digest("SHA256", topic, "enc")
    item = OpenSSL::HMAC.digest("SHA256", topic, "mac")
    detail = OpenSSL::Cipher::AES.new(256, :CBC)
    detail.encrypt
    detail.key = content_lot
    iv = detail.random_iv
    piece = iv + detail.update(data.to_s) + detail.final
    memo_card = piece + OpenSSL::HMAC.digest("SHA256", item, piece)
    extent = partner.public_key.encrypt(topic, rsa_padding_mode: "oaep")
    content_type :json
    JSON.generate({ envelope: Base64.strict_encode64(extent + memo_card) })
  end
end
