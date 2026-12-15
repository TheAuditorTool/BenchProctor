# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class TallySeasons < Sinatra::Base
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
  post Mustermann.new("/seasons/tally") do
    user_input = DB[:kv_cache].where(k: "draft:tally_seasons").get(:value).to_s
    fields = { "value" => user_input }
    data = fields.fetch("value", "")
    response.redirect(data, 303)
    content_type :json
    JSON.generate({ status: "ok" })
  end

  post Mustermann.new("/seasons/tally/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:tally_seasons", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
