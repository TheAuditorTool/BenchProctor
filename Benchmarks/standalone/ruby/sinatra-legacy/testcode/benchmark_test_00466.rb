# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class MergePatients < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:merge_patients").get(:value).to_s
    card_strip = lambda do |listing_slip|
      listing_slip.to_s.strip
    end
    data = card_strip.call(user_input)
    chunk_entry = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    $stderr.puts("action=" + chunk_entry.to_s)
    content_type :json
    JSON.generate({ logged: true })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:merge_patients", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
