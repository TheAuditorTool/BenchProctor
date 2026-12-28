# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class ReserveBranches < Sinatra::Base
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
  post Mustermann.new("/branches/reserve") do
    user_input = params[:field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "#{user_input}"
    panel = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    note_row = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    quote = OpenSSL::Cipher::AES256.new(:CBC)
    quote.encrypt
    quote.key = panel
    page = quote.random_iv
    segment = page + quote.update(data.to_s) + quote.final
    strip_unit = segment + OpenSSL::HMAC.digest("SHA256", note_row, segment)
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(strip_unit) })
  end
end
