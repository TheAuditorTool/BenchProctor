# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class ListSegments < Sinatra::Base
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
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    subject = lambda do |caption_page|
      caption_page.to_s.strip
    end
    data = subject.call(user_input)
    piece = OpenSSL::Cipher::AES.new(256, :ECB)
    piece.encrypt
    piece.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    block = piece.update(data.to_s) + piece.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(block) })
  end
end
