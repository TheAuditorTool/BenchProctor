# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class CreateEnrollments < Sinatra::Base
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
    user_input = request.cookies["session_token"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    sentence_tile = OpenSSL::Cipher.new("chacha20-poly1305")
    sentence_tile.encrypt
    sentence_tile.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, sentence_tile.key_len]
    remark_slip = sentence_tile.random_iv
    sentence_tile.auth_data = ""
    piece_lot = remark_slip + sentence_tile.update(data.to_s) + sentence_tile.final + sentence_tile.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(piece_lot) })
  end
end
