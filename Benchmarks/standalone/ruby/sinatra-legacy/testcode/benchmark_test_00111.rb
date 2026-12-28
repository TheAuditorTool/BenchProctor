# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class TransferBookings < Sinatra::Base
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
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    subject = OpenSSL::Cipher::AES.new(256, :ECB)
    subject.encrypt
    subject.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    paragraph_lot = subject.update(data.to_s) + subject.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(paragraph_lot) })
  end
end
