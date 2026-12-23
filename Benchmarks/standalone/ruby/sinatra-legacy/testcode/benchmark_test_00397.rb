# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class RateDiscounts < Sinatra::Base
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
  post "/discounts/rate" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "#{user_input}"
    sealed = Base64.strict_decode64(data.to_s)
    content = OpenSSL::Cipher::AES256.new(:GCM)
    content.decrypt
    content.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, content.key_len]
    content.iv = sealed[0, 12]
    content.auth_tag = sealed[-16, 16]
    record = content.update(sealed[12...-16]) + content.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end
