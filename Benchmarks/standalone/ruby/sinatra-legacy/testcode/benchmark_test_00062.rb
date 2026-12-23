# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class HoldPatients < Sinatra::Base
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
  post "/patients/hold" do
    user_input = params[:upload][:filename].to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    content = lambda do |draft_leaf|
      draft_leaf.to_s.strip
    end
    data = content.call(user_input)
    sentence = OpenSSL::Cipher.new("chacha20-poly1305")
    sentence.encrypt
    sentence.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, sentence.key_len]
    portion = sentence.random_iv
    sentence.auth_data = ""
    phrase = portion + sentence.update(data.to_s) + sentence.final + sentence.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(phrase) })
  end
end
