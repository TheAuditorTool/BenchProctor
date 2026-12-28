# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class EstimateTrips < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:estimate_trips").get(:value).to_s
    data = user_input.to_s[0, 1_048_576]
    sealed = Base64.strict_decode64(data.to_s)
    page = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "enc")
    chunk_block = OpenSSL::HMAC.digest("SHA256", Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY")), "mac")
    raise ArgumentError, "bad record" unless OpenSSL.fixed_length_secure_compare(OpenSSL::HMAC.digest("SHA256", chunk_block, sealed[0...-32]), sealed[-32, 32])
    piece_stack = OpenSSL::Cipher::AES.new(256, :CBC)
    piece_stack.decrypt
    piece_stack.key = page
    piece_stack.iv = sealed[0, 16]
    record = piece_stack.update(sealed[16...-32]) + piece_stack.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:estimate_trips", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
