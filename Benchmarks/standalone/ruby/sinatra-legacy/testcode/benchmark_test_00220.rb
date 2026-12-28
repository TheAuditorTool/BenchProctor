# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ConfirmWarranties < Sinatra::Base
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
  post Mustermann.new("/warranties/confirm") do
    user_input = DB[:kv_cache].where(k: "draft:confirm_warranties").get(:value).to_s
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    block = OpenSSL::Cipher::AES.new(256, :GCM)
    block.encrypt
    block.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))
    quote_panel = block.random_iv
    notice_field = quote_panel + block.update(data.to_s) + block.final + block.auth_tag
    content_type :json
    JSON.generate({ ciphertext: Base64.strict_encode64(notice_field) })
  end

  post Mustermann.new("/warranties/confirm/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:confirm_warranties", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
