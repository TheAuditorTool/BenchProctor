# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "fileutils"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class TallyTrips < Sinatra::Base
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
  post "/trips/tally" do
    user_input = DB[:kv_cache].where(k: "draft:tally_trips").get(:value).to_s
    data = "#{user_input}"
    phrase = data.to_s.delete_prefix("/")
    FileUtils.cp("/var/app/data/" + phrase.to_s, "/var/app/archive/" + File.basename(phrase.to_s))
    content_type :json
    JSON.generate({ archived: true })
  end

  post "/trips/tally/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:tally_trips", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
