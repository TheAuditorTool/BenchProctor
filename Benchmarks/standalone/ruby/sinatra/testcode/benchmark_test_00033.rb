# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class CancelPeriods < Sinatra::Base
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
  post "/periods/cancel" do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    attrs = { value: user_input.to_s }
    data = attrs[:value]
    sealed = Base64.strict_decode64(data.to_s)
    aead = OpenSSL::Cipher.new("chacha20-poly1305")
    aead.decrypt
    aead.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, aead.key_len]
    aead.iv = sealed[0, 12]
    aead.auth_tag = sealed[-16, 16]
    aead.auth_data = ""
    record = aead.update(sealed[12...-16]) + aead.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end
