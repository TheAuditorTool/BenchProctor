# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class NotifyCredits < Sinatra::Base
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
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[0, 1_048_576]
    content = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    element_panel = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    column = OpenSSL::Cipher::AES256.new(:CBC)
    column.encrypt
    column.key = content
    portion = column.random_iv
    row = portion + column.update(data.to_s) + column.final
    snapshot_tile = row + OpenSSL::HMAC.digest("SHA256", element_panel, row)
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(snapshot_tile) })
  end
end
