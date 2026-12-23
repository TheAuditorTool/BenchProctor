# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class NotifyEvents < Sinatra::Base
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
    { value: user_input } => { value: data }
    segment = OpenSSL::Cipher::AES.new(256, :GCM)
    segment.encrypt
    segment.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, segment.key_len]
    excerpt_strip = segment.random_iv
    content = excerpt_strip + segment.update(data.to_s) + segment.final + segment.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(content) })
  end
end
