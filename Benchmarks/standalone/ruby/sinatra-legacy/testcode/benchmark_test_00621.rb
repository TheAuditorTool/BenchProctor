# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class RestoreRosters < Sinatra::Base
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
    user_input = params[:field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "#{user_input}"
    phrase = OpenSSL::Cipher.new("des-ede3-cbc")
    phrase.encrypt
    phrase.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, phrase.key_len]
    content_item = phrase.random_iv
    content = content_item + phrase.update(data.to_s) + phrase.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(content) })
  end
end
