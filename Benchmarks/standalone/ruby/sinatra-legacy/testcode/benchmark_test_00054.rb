# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"
require "base64"

class ExtendTours < Sinatra::Base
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
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    subject = OpenSSL::Cipher::AES.new(256, :ECB)
    subject.encrypt
    subject.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    text_block = subject.update(data.to_s) + subject.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(text_block) })
  end
end
