# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class ConfirmDiscounts < Sinatra::Base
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
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |row| row.provided? && row.basic? ? row.username : "" }.to_s
    ActiveModel::Type::String.new.cast(user_input)
    slot_leaf = { value: user_input.to_s }
    data = slot_leaf[:value]
    note = OpenSSL::Cipher::AES.new(256, :ECB)
    note.encrypt
    note.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    quote = note.update(data.to_s) + note.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(quote) })
  end
end
