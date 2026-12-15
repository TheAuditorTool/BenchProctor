# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ReserveSurveys < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:reserve_surveys").get(:value).to_s
    page_number = (params[:page] || "1").to_s
    page_schema = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[0-9]{1,4}\z/) }
    unless page_schema.call(value: page_number.to_s).success?
      halt 400, JSON.generate({ error: "invalid page" })
      return
    end
    schema = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9_.%]+\z/) }
    unless schema.call(value: user_input.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    processed = user_input
    record = `whois -- #{processed}`
    content_type :json
    JSON.generate({ page: page_number.to_i, record: record })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:reserve_surveys", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
