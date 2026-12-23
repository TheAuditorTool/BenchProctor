# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RankContacts < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:rank_contacts").get(:value).to_s
    content = -> { user_input.to_s.strip }
    data = content.call
    remark_record = OpenSSL::Cipher.new("des-ede3-cbc")
    remark_record.encrypt
    remark_record.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, remark_record.key_len]
    sentence = remark_record.random_iv
    phrase = sentence + remark_record.update(data.to_s) + remark_record.final
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(phrase) })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:rank_contacts", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
