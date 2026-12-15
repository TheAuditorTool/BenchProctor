# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class ActivateKits < Sinatra::Base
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
  post "/kits/activate" do
    user_input = request.env["HTTP_REFERER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    aead = OpenSSL::Cipher.new("chacha20-poly1305")
    aead.encrypt
    aead.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, aead.key_len]
    nonce = aead.random_iv
    aead.auth_data = ""
    ciphertext = nonce + aead.update(data.to_s) + aead.final + aead.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(ciphertext) })
  end
end
