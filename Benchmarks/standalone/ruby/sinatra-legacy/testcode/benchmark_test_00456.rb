# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class DuplicateBids < Sinatra::Base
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
    user_input = params[:upload][:filename].to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    column = lambda do |summary_record|
      summary_record.to_s.strip
    end
    data = column.call(user_input)
    sentence = OpenSSL::Cipher::AES.new(256, :ECB)
    sentence.encrypt
    sentence.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    phrase = sentence.update(data.to_s) + sentence.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(phrase) })
  end
end
