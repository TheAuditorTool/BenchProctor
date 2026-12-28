# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class UnlockBranches < Sinatra::Base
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
  post Mustermann.new("/branches/unlock") do
    user_input = DB[:kv_cache].where(k: "draft:unlock_branches").get(:value).to_s
    data = "%s" % user_input
    phrase_leaf = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless phrase_leaf && (phrase_leaf == "/var/app/data" || phrase_leaf.start_with?("/var/app/data/"))
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    File.rename("/var/app/uploads/incoming.tmp", phrase_leaf.to_s)
    content_type :json
    JSON.generate({ moved: true })
  end

  post Mustermann.new("/branches/unlock/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:unlock_branches", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
