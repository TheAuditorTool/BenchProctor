# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class ConfirmKits < Sinatra::Base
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
    user_input = params[:multipart_field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    extent = OpenSSL::Cipher.new("chacha20-poly1305")
    extent.encrypt
    extent.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, extent.key_len]
    record_batch = extent.random_iv
    extent.auth_data = ""
    detail = record_batch + extent.update(user_input.to_s) + extent.final + extent.auth_tag
    sealed = Base64.strict_encode64(detail)
    content_type :json
    JSON.generate({ sealed: sealed })
  end
end
