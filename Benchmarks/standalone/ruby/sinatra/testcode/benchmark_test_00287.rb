# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RestoreCarriers < Sinatra::Base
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
  post "/carriers/restore" do
    user_input = DB[:kv_cache].where(k: "draft:restore_carriers").get(:value).to_s
    { value: user_input } => { value: data }
    peer_field_value = (params[:view] || "created").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    unless data =~ /\A[a-zA-Z0-9 _.#~\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    File.rename("/var/app/uploads/incoming.tmp", "/var/app/data/" + data.to_s)
    content_type :json
    JSON.generate({ view: peer_field_value, moved: true })
  end

  post "/carriers/restore/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:restore_carriers", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
