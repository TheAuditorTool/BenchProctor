# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class PriceReturns < Sinatra::Base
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
  post Mustermann.new("/returns/price") do
    user_input = DB[:kv_cache].where(k: "draft:price_returns").get(:value).to_s
    data = user_input.to_s[0, 1_048_576]
    sealed = Base64.strict_decode64(data.to_s)
    segment = OpenSSL::Cipher::DES.new(:EDE3, :CBC)
    segment.decrypt
    segment.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, segment.key_len]
    segment.iv = sealed[0, 8]
    record = segment.update(sealed[8..]) + segment.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end

  post Mustermann.new("/returns/price/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:price_returns", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
