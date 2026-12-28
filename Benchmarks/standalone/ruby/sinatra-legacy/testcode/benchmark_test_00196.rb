# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RankBudgets < Sinatra::Base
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
  post "/budgets/rank" do
    user_input = DB[:kv_cache].where(k: "draft:rank_budgets").get(:value).to_s
    { value: user_input } => { value: data }
    sealed = Base64.strict_decode64(data.to_s)
    strip_group = OpenSSL::Cipher.new("chacha20-poly1305")
    strip_group.decrypt
    strip_group.key = Base64.strict_decode64(ENV.fetch("DATA_ENC_KEY"))[0, strip_group.key_len]
    strip_group.iv = sealed[0, 12]
    strip_group.auth_tag = sealed[-16, 16]
    strip_group.auth_data = ""
    record = strip_group.update(sealed[12...-16]) + strip_group.final
    content_type :json
    JSON.generate({ record: record.force_encoding(Encoding::UTF_8).scrub })
  end

  post "/budgets/rank/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:rank_budgets", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
