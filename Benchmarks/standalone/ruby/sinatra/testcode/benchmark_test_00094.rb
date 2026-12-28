# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class ReassignItineraries < Sinatra::Base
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
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |panel| panel.provided? && panel.basic? ? panel.username : "" }.to_s
    ActiveModel::Type::String.new.cast(user_input)
    entry_card = { value: user_input.to_s }
    data = entry_card[:value]
    row = OpenSSL::Cipher::AES.new(256, :GCM)
    row.encrypt
    row.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    extent = row.random_iv
    content_tile = extent + row.update(data.to_s) + row.final + row.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(content_tile) })
  end
end
