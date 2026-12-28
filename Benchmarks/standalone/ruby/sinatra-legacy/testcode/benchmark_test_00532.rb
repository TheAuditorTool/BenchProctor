# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class BatchInstallments < Sinatra::Base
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
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    snapshot = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    row_lot = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    block = OpenSSL::Cipher::AES256.new(:CBC)
    block.encrypt
    block.key = snapshot
    content_item = block.random_iv
    panel_batch = content_item + block.update(data.to_s) + block.final
    entry_lot = panel_batch + OpenSSL::HMAC.digest("SHA256", row_lot, panel_batch)
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(entry_lot) })
  end
end
