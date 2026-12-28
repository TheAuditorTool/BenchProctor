# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class DuplicateGrants < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:duplicate_grants").get(:value).to_s
    data = user_input ? user_input : ''
    sheet = OpenSSL::Cipher.new("des-ede3-cbc")
    sheet.encrypt
    sheet.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, sheet.key_len]
    column_group = sheet.random_iv
    subject = column_group + sheet.update(data.to_s) + sheet.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(subject) })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:duplicate_grants", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
