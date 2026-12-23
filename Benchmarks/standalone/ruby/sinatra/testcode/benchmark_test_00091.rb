# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class ListCollections < Sinatra::Base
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
  post "/collections/list" do
    user_input = params[:field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.gsub("\u0000", "")
    piece = OpenSSL::Cipher::AES.new(256, :GCM)
    piece.encrypt
    piece.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, piece.key_len]
    iv = piece.random_iv
    page_tile = iv + piece.update(data.to_s) + piece.final + piece.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(page_tile) })
  end
end
