# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class SubmitFulfillments < Sinatra::Base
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
    row = OpenSSL::Cipher::AES.new(256, :ECB)
    row.encrypt
    row.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    strip_item = row.update(data.to_s) + row.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(strip_item) })
  end
end
