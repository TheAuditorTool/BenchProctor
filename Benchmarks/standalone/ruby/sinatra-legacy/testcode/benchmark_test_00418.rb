# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ArchiveEnrollments < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:archive_enrollments").get(:value).to_s
    column = -> { user_input.to_s.strip }
    data = column.call
    sample_line = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    segment = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    sentence = OpenSSL::Cipher::AES256.new(:CBC)
    sentence.encrypt
    sentence.key = sample_line
    row = sentence.random_iv
    sheet_tile = row + sentence.update(data.to_s) + sentence.final
    phrase = sheet_tile + OpenSSL::HMAC.digest("SHA256", segment, sheet_tile)
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(phrase) })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:archive_enrollments", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
