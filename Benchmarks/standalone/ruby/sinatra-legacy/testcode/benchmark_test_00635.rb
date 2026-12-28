# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class LockReviews < Sinatra::Base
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
  post "/reviews/lock" do
    user_input = DB[:kv_cache].where(k: "draft:lock_reviews").get(:value).to_s
    data = user_input.split(/[ \t]+/).join(" ")
    summary_sheet = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9_.%]+\z/) }
    unless summary_sheet.call(value: data.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    IO.popen(["sh", "-c", "echo " + data], &:read)
    content_type :json
    JSON.generate({ status: "ok" })
  end

  post "/reviews/lock/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:lock_reviews", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
