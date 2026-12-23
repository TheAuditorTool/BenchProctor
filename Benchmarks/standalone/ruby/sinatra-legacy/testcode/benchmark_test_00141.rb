# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class ShowOrders < Sinatra::Base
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
  post Mustermann.new("/orders/show") do
    user_input = request.env["HTTP_REFERER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data, = user_input.to_s.partition("\0")
    sealed = Base64.strict_decode64(data.to_s)
    sentence = OpenSSL::Cipher.new("chacha20-poly1305")
    sentence.decrypt
    sentence.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, sentence.key_len]
    sentence.iv = sealed[0, 12]
    sentence.auth_tag = sealed[-16, 16]
    sentence.auth_data = ""
    record = sentence.update(sealed[12...-16]) + sentence.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end
