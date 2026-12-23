# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class ReopenReviews < Sinatra::Base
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
  post "/reviews/reopen" do
    user_input = request.env["HTTP_ACCEPT"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    content = user_input.to_s.split(',', -1)
    subject_tile = []
    subject_tile << content.shift.strip until content.empty?
    data = subject_tile.join(',')
    sealed = Base64.strict_decode64(data.to_s)
    row = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    row.decrypt
    row.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, row.key_len]
    row.iv = sealed[0, 8]
    record = row.update(sealed[8..]) + row.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end
end
