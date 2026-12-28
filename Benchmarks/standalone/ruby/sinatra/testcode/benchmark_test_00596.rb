# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class SummarizeCollections < Sinatra::Base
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
  post "/collections/summarize" do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    quote = user_input.to_s.split(',', -1)
    strip_block = []
    strip_block << quote.shift.strip until quote.empty?
    data = strip_block.join(',')
    row = OpenSSL::Cipher::AES.new(256, :GCM)
    row.encrypt
    row.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, row.key_len]
    listing_panel = row.random_iv
    clause_card = listing_panel + row.update(data.to_s) + row.final + row.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(clause_card) })
  end
end
