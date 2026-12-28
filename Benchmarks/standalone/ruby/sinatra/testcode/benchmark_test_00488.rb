# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class CreateRatings < Sinatra::Base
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
  post Mustermann.new("/ratings/create") do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    sealed = Base64.strict_decode64(data.to_s)
    content_part = OpenSSL::Cipher.new("chacha20-poly1305")
    content_part.decrypt
    content_part.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, content_part.key_len]
    content_part.iv = sealed[0, 12]
    content_part.auth_tag = sealed[-16, 16]
    content_part.auth_data = ""
    record = content_part.update(sealed[12...-16]) + content_part.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end
