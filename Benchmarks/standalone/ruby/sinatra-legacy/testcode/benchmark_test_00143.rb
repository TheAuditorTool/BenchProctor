# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class ResumeLessons < Sinatra::Base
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
    user_input = params[:field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "#{user_input}"
    segment = OpenSSL::Cipher.new("chacha20-poly1305")
    segment.encrypt
    segment.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, segment.key_len]
    tile_sheet = segment.random_iv
    segment.auth_data = ""
    row = tile_sheet + segment.update(data.to_s) + segment.final + segment.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(row) })
  end
end
