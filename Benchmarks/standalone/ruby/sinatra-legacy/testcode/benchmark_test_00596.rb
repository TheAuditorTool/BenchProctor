# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class PinAppointments < Sinatra::Base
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
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    data = "#{user_input}"
    phrase = OpenSSL::Cipher::AES.new(256, :ECB)
    phrase.encrypt
    phrase.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    phrase_batch = phrase.update(data.to_s) + phrase.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(phrase_batch) })
  end
end
