# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RestoreGuests < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:restore_guests").get(:value).to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    peer_field_value = (request.env["HTTP_X_ATTACHMENT"] || "readme.md").to_s
    peer_checked_path = "/var/app/data/" + File.basename(peer_field_value)
    content = File.read("/var/app/data/" + data)
    content_type :json
    JSON.generate({ attachment: File.file?(peer_checked_path), content: content })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:restore_guests", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
