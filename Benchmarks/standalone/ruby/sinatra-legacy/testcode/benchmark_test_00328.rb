# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class PrioritizeLeases < Sinatra::Base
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
  post Mustermann.new("/leases/prioritize") do
    user_input = DB[:kv_cache].where(k: "draft:prioritize_leases").get(:value).to_s
    data = "%s" % user_input
    summary = data.to_s.delete_prefix("/")
    File.rename("/var/app/uploads/incoming.tmp", "/var/app/data/" + summary.to_s)
    content_type :json
    JSON.generate({ moved: true })
  end

  post Mustermann.new("/leases/prioritize/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:prioritize_leases", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
