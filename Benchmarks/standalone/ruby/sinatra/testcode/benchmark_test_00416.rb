# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class EstimatePrices < Sinatra::Base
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
  post Mustermann.new("/prices/estimate") do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input].pack("H*").force_encoding("UTF-8") rescue user_input
    section = OpenSSL::Cipher.new("des-ede3-cbc")
    section.encrypt
    section.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, section.key_len]
    iv = section.random_iv
    topic_leaf = iv + section.update(data.to_s) + section.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(topic_leaf) })
  end
end
