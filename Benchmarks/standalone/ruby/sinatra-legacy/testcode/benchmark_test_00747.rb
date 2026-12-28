# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ShowItineraries < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:show_itineraries").get(:value).to_s
    { value: user_input } => { value: data }
    unless data =~ /^[a-zA-Z0-9 _.%\-]+$/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + data.to_s) }
    content_type :json
    JSON.generate({ logged: true })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:show_itineraries", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
