# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class NotifyTransfers < Sinatra::Base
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
  post "/*id" do
    user_input = params[:id].to_s
    data = +""
    data << user_input.to_s
    detail = OpenSSL::Cipher.new("chacha20-poly1305")
    detail.encrypt
    detail.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, detail.key_len]
    portion_card = detail.random_iv
    detail.auth_data = ""
    extent = portion_card + detail.update(data.to_s) + detail.final + detail.auth_tag
    sealed = Base64.strict_encode64(extent)
    content_type :json
    JSON.generate({ sealed: sealed })
  end
end
