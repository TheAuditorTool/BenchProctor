# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class SummarizePromotions < Sinatra::Base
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
  post Mustermann.new("/promotions/summarize") do
    user_input = DB[:kv_cache].where(k: "draft:summarize_promotions").get(:value).to_s
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    peer_field_value = (params[:sort] || "name").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    system("echo " + data)
    content_type :json
    JSON.generate({ status: "ok", sort: peer_field_value })
  end

  post Mustermann.new("/promotions/summarize/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:summarize_promotions", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
