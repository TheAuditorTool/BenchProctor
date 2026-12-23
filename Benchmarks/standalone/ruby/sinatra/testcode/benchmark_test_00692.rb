# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ShowBenefits < Sinatra::Base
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
  post Mustermann.new("/benefits/show") do
    user_input = DB[:kv_cache].where(k: "draft:show_benefits").get(:value).to_s
    data = user_input.to_s[0, 1_048_576]
    item = "/var/app/data/" + File.basename(data)
    File.delete(item)
    content_type :json
    JSON.generate({ status: "ok" })
  end

  post Mustermann.new("/benefits/show/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:show_benefits", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
