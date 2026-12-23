# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class PrioritizeClinics < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    { value: user_input } => { value: data }
    sentence = OpenSSL::Cipher.new("des-ede3-cbc")
    sentence.encrypt
    sentence.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, sentence.key_len]
    item_card = sentence.random_iv
    column = item_card + sentence.update(data.to_s) + sentence.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(column) })
  end
end
