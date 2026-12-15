# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class PublishTrainings < Sinatra::Base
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
  post Mustermann.new("/trainings/publish") do
    user_input = DB[:kv_cache].where(k: "draft:publish_trainings").get(:value).to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    processed = data
    settings.set(:announcement, processed.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end

  post Mustermann.new("/trainings/publish/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:publish_trainings", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
