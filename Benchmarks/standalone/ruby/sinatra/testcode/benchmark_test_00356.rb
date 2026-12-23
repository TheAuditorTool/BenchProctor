# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ListPromotions < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:list_promotions").get(:value).to_s
    data = [user_input, nil].compact.first
    digest = OpenSSL::HMAC.hexdigest("SHA256", ENV.fetch("DIGEST_KEY"), data.to_s)
    content_type :json
    JSON.generate({ digest: digest })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:list_promotions", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
