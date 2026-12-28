# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class CreateDeliveries < Sinatra::Base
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
  post "/deliveries/create" do
    user_input = DB[:kv_cache].where(k: "draft:create_deliveries").get(:value).to_s
    data = user_input.split(/[ \t]+/).join(" ")
    unless data =~ /\A[a-zA-Z0-9 _.#~\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    summary = "/var/app/data/" + data.to_s
    unless File.file?(summary) && File.readable?(summary)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    sample_card = File.open(summary, "rb") { |memo_column| memo_column.read(65_536) }
    content_type :json
    JSON.generate({ preview: sample_card.to_s })
  end

  post "/deliveries/create/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:create_deliveries", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
