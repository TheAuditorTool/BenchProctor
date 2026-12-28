# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class CreateDiscounts < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    segment = OpenSSL::Cipher::AES.new(256, :ECB)
    segment.encrypt
    segment.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    element_field = segment.update(data.to_s) + segment.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(element_field) })
  end
end
