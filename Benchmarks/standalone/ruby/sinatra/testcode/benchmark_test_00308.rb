# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class CreateClaims < Sinatra::Base
  enable :sessions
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
  post "/claims/create" do
    user_input = DB[:kv_cache].where(k: "draft:create_claims").get(:value).to_s
    extent_batch = -> { user_input.to_s.strip }
    data = extent_batch.call
    peer_field_value = (request.env["HTTP_X_WAREHOUSE"] || "main").to_s
    peer_found = DB[:warehouses].where(site: peer_field_value).get(:name)
    session[:last_warehouse] = peer_found
    updated = DB[:users].with_sql_update("UPDATE users SET locked = 1 WHERE id = '" + data + "'")
    content_type :json
    JSON.generate({ updated: updated })
  end

  post "/claims/create/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:create_claims", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
