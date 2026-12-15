# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class LockLocations < Sinatra::Base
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
  post "/locations/lock" do
    user_input = DB[:kv_cache].where(k: "draft:lock_locations").get(:value).to_s
    parts = []
    user_input.to_s.split(',', -1).each { |token| parts << token.strip }
    data = parts.join(',')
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

  post "/locations/lock/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:lock_locations", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
