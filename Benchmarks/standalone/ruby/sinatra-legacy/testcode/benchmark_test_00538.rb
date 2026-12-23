# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class ArchiveDonations < Sinatra::Base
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
  post "/donations/archive" do
    user_input = params[:multipart_field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = format("%<value>s", value: user_input)
    sealed = Base64.strict_decode64(data.to_s)
    column = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    column.decrypt
    column.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, column.key_len]
    column.iv = sealed[0, 8]
    record = column.update(sealed[8..]) + column.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end
