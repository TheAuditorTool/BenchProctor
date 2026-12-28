# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ReopenMilestones < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:reopen_milestones").get(:value).to_s
    data = user_input.split(/[ \t]+/).join(" ")
    sheet = data.gsub("../", "")
    sample_entry = "/var/app/data/" + sheet.to_s
    unless File.file?(sample_entry) && File.readable?(sample_entry)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    summary = File.open(sample_entry, "rb") { |content| content.read(65_536) }
    content_type :json
    JSON.generate({ preview: summary.to_s })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:reopen_milestones", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
