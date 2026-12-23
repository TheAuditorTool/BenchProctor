# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RankLeads < Sinatra::Base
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
  post "/leads/rank" do
    user_input = DB[:kv_cache].where(k: "draft:rank_leads").get(:value).to_s
    portion = -> { user_input.to_s.strip }
    data = portion.call
    partner = OpenSSL::X509::Certificate.new(File.read("/etc/app/partner_cert.pem"))
    listing_piece = OpenSSL::Random.random_bytes(32)
    phrase = OpenSSL::HMAC.digest("SHA256", listing_piece, "enc")
    sentence = OpenSSL::HMAC.digest("SHA256", listing_piece, "mac")
    column = OpenSSL::Cipher::AES.new(256, :CBC)
    column.encrypt
    column.key = phrase
    column_line = column.random_iv
    content = column_line + column.update(data.to_s) + column.final
    segment = content + OpenSSL::HMAC.digest("SHA256", sentence, content)
    row = partner.public_key.encrypt(listing_piece, rsa_padding_mode: "oaep")
    content_type :json
    JSON.generate({ envelope: Base64.strict_encode64(row + segment) })
  end

  post "/leads/rank/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:rank_leads", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
