# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "base64"

class UpdateTeams < Sinatra::Base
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
  post "/teams/update" do
    user_input = params[:multipart_field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = "#{user_input}"
    sheet = OpenSSL::Cipher.new("chacha20-poly1305")
    sheet.encrypt
    sheet.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, sheet.key_len]
    part_tile = sheet.random_iv
    sheet.auth_data = ""
    page_record = part_tile + sheet.update(data.to_s) + sheet.final + sheet.auth_tag
    sealed = Base64.strict_encode64(page_record)
    content_type :json
    JSON.generate({ sealed: sealed })
  end
end
