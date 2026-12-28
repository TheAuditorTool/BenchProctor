# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class ExtendCarriers < Sinatra::Base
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
  post "/carriers/extend" do
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    sealed = Base64.strict_decode64(data.to_s)
    sentence_column = OpenSSL::Cipher::AES256.new(:GCM)
    sentence_column.decrypt
    sentence_column.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, sentence_column.key_len]
    sentence_column.iv = sealed[0, 12]
    sentence_column.auth_tag = sealed[-16, 16]
    record = sentence_column.update(sealed[12...-16]) + sentence_column.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end
