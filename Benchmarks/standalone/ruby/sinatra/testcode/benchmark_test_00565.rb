# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class NotifyListings < Sinatra::Base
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
  post "/" do
    user_input = DB[:kv_cache].where(k: "draft:notify_listings").get(:value).to_s
    data = user_input.split(/[ \t]+/).join(" ")
    peer_field_value = (params[:region] || "north").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9_.%]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    session[:last_region] = peer_field_value
    unless %w[ls cat date whoami].include?(data.to_s)
      halt 400, JSON.generate({ error: "forbidden" })
      return
    end
    detail = Process.spawn(data.to_s)
    _, status = Process.wait2(detail)
    content_type :json
    JSON.generate({ exit_status: status.exitstatus })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:notify_listings", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
