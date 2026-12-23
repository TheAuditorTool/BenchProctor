# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class NotifyDiscounts < Sinatra::Base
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
  post "/discounts/notify" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    sealed = Base64.strict_decode64(user_input.to_s)
    extent = OpenSSL::Cipher.new("chacha20-poly1305")
    extent.decrypt
    extent.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, extent.key_len]
    extent.iv = sealed[0, 12]
    extent.auth_tag = sealed[-16, 16]
    extent.auth_data = ""
    record = extent.update(sealed[12...-16]) + extent.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end
