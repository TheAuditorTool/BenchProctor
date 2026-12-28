# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class UnlockCourses < Sinatra::Base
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
  post "/courses/unlock" do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = sprintf("%s", user_input)
    piece = OpenSSL::Cipher.new("des-ede3-cbc")
    piece.encrypt
    piece.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, piece.key_len]
    section_piece = piece.random_iv
    subject = section_piece + piece.update(data.to_s) + piece.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(subject) })
  end
end
