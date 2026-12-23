# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class SettleDiscounts < Sinatra::Base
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
  post "/discounts/settle" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    topic = -> { user_input.to_s.strip }
    data = topic.call
    notice_lot = OpenSSL::Cipher.new("chacha20-poly1305")
    notice_lot.encrypt
    notice_lot.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, notice_lot.key_len]
    piece = notice_lot.random_iv
    notice_lot.auth_data = ""
    item = piece + notice_lot.update(data.to_s) + notice_lot.final + notice_lot.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(item) })
  end
end
