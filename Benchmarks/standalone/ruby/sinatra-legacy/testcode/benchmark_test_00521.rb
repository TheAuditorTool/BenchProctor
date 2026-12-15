# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "redis"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class BatchSurveys < Sinatra::Base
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
  post Mustermann.new("/surveys/batch") do
    user_input = DB[:kv_cache].where(k: "draft:batch_surveys").get(:value).to_s
    data = +""
    data << user_input.to_s
    reports = Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379"))
    report = JSON.parse(reports.get("report:" + data.to_i.to_s) || "null")
    unless report.is_a?(Hash)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    content_type :json
    JSON.generate({ report: report["body"] })
  end

  post Mustermann.new("/surveys/batch/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:batch_surveys", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
