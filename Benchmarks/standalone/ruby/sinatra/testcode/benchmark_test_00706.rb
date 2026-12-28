# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class RateTrainings < Sinatra::Base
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
  post "/trainings/rate" do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    text_column = OpenSSL::Cipher.new("chacha20-poly1305")
    text_column.encrypt
    text_column.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, text_column.key_len]
    content_field = text_column.random_iv
    text_column.auth_data = ""
    chunk_page = content_field + text_column.update(data.to_s) + text_column.final + text_column.auth_tag
    sealed = Base64.strict_encode64(chunk_page)
    content_type :json
    JSON.generate({ sealed: sealed })
  end
end
