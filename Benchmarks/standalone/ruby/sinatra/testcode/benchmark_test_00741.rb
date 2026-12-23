# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class PublishFleets < Sinatra::Base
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
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    extent = OpenSSL::Cipher::AES.new(256, :GCM)
    extent.encrypt
    extent.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, extent.key_len]
    iv = extent.random_iv
    item_page = iv + extent.update(data.to_s) + extent.final + extent.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(item_page) })
  end
end
