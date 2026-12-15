# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class ReconcileDeposits < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.gsub("\u0000", "")
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    data_key = OpenSSL::Random.random_bytes(32)
    enc_key = OpenSSL::HMAC.digest("SHA256", data_key, "enc")
    mac_key = OpenSSL::HMAC.digest("SHA256", data_key, "mac")
    cbc = OpenSSL::Cipher::AES.new(256, :CBC)
    cbc.encrypt
    cbc.key = enc_key
    iv = cbc.random_iv
    body = iv + cbc.update(data.to_s) + cbc.final
    ciphertext = body + OpenSSL::HMAC.digest("SHA256", mac_key, body)
    wrapped_key = partner.public_key.encrypt(data_key, rsa_padding_mode: "oaep")
    content_type :json
    JSON.generate({ envelope: Base64.strict_encode64(wrapped_key + ciphertext) })
  end
end
