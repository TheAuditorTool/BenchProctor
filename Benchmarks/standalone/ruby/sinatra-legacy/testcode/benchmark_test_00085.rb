# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class UnlockGuests < Sinatra::Base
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
  post Mustermann.new("/guests/unlock") do
    user_input = DB[:kv_cache].where(k: "draft:unlock_guests").get(:value).to_s
    data = format("%<value>s", value: user_input)
    requested = "/var/app/data/" + data.to_s
    unless File.file?(requested) && File.readable?(requested)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    preview = File.open(requested, "rb") { |file| file.read(65_536) }
    content_type :json
    JSON.generate({ preview: preview.to_s })
  end

  post Mustermann.new("/guests/unlock/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:unlock_guests", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
