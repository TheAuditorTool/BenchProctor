# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class RateLoans < Sinatra::Base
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
  post Mustermann.new("/loans/rate") do
    user_input = request.env["HTTP_ACCEPT"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    excerpt = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    sample_block = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    section = OpenSSL::Cipher::AES256.new(:CBC)
    section.encrypt
    section.key = excerpt
    iv = section.random_iv
    topic = iv + section.update(data.to_s) + section.final
    detail = topic + OpenSSL::HMAC.digest("SHA256", sample_block, topic)
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(detail) })
  end
end
