# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class CancelQuotes < Sinatra::Base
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
  post "/quotes/cancel" do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    data = "#{user_input}"
    row = OpenSSL::Cipher::AES.new(256, :GCM)
    row.encrypt
    row.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    memo_lot = row.random_iv
    column = memo_lot + row.update(data.to_s) + row.final + row.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(column) })
  end
end
