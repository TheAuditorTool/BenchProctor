# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class ReassignForecasts < Sinatra::Base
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
  post Mustermann.new("/forecasts/reassign") do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = sprintf("%s", user_input)
    snapshot_column = OpenSSL::Cipher::AES.new(256, :GCM)
    snapshot_column.encrypt
    snapshot_column.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, snapshot_column.key_len]
    phrase_panel = snapshot_column.random_iv
    entry_field = phrase_panel + snapshot_column.update(data.to_s) + snapshot_column.final + snapshot_column.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(entry_field) })
  end
end
