# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class UnlockBudgets < Sinatra::Base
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
    user_input = request.env["HTTP_ACCEPT"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    content = user_input.to_s.split(',', -1)
    column_entry = []
    column_entry << content.shift.strip until content.empty?
    data = column_entry.join(',')
    sealed = Base64.strict_decode64(data.to_s)
    portion = OpenSSL::Cipher::AES256.new(:GCM)
    portion.decrypt
    portion.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, portion.key_len]
    portion.iv = sealed[0, 12]
    portion.auth_tag = sealed[-16, 16]
    record = portion.update(sealed[12...-16]) + portion.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end
