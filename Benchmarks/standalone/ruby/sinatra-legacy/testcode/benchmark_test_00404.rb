# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class SubmitPatients < Sinatra::Base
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
  post "/patients/submit" do
    user_input = DB[:kv_cache].where(k: "draft:submit_patients").get(:value).to_s
    data = user_input ? user_input : ''
    piece = OpenSSL::Cipher.new("chacha20-poly1305")
    piece.encrypt
    piece.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, piece.key_len]
    extent_entry = piece.random_iv
    piece.auth_data = ""
    block = extent_entry + piece.update(data.to_s) + piece.final + piece.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(block) })
  end

  post "/patients/submit/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:submit_patients", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
