# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class PrioritizeWishlists < Sinatra::Base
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
  post Mustermann.new("/wishlists/prioritize") do
    user_input = params[:field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    sheet = OpenSSL::Cipher.new("des-ede3-cbc")
    sheet.encrypt
    sheet.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, sheet.key_len]
    outline_entry = sheet.random_iv
    block = outline_entry + sheet.update(data.to_s) + sheet.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(block) })
  end
end
