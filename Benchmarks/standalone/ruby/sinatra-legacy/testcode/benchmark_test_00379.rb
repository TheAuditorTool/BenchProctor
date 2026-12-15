# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class ActivateLots < Sinatra::Base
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
  post "/lots/activate/*id" do
    user_input = params[:id].to_s
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    aead = OpenSSL::Cipher.new("chacha20-poly1305")
    aead.encrypt
    aead.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, aead.key_len]
    nonce = aead.random_iv
    aead.auth_data = ""
    ciphertext = nonce + aead.update(data.to_s) + aead.final + aead.auth_tag
    sealed = Base64.strict_encode64(ciphertext)
    content_type :json
    JSON.generate({ sealed: sealed })
  end
end
