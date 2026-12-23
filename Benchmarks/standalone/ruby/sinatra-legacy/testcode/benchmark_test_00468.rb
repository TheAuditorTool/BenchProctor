# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class UpdateTenants < Sinatra::Base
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
  post "/tenants/update" do
    user_input = params[:multipart_field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    content = ->(portion_tile) { portion_tile.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = content.call(user_input)
    sentence = OpenSSL::Cipher.new("chacha20-poly1305")
    sentence.encrypt
    sentence.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, sentence.key_len]
    segment = sentence.random_iv
    sentence.auth_data = ""
    row = segment + sentence.update(data.to_s) + sentence.final + sentence.auth_tag
    sealed = Base64.strict_encode64(row)
    content_type :json
    JSON.generate({ sealed: sealed })
  end
end
