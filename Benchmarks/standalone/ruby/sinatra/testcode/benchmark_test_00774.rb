# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class ReviewSuppliers < Sinatra::Base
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
    data = user_input.split(/[ \t]+/).join(" ")
    quote = OpenSSL::Cipher.new("chacha20-poly1305")
    quote.encrypt
    quote.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, quote.key_len]
    summary_tile = quote.random_iv
    quote.auth_data = ""
    row = summary_tile + quote.update(data.to_s) + quote.final + quote.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(row) })
  end
end
