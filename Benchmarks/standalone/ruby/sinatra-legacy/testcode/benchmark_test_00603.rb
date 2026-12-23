# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class PlanAppointments < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:plan_appointments").get(:value).to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    peer_field_value = (request.env["HTTP_X_ATTACHMENT"] || "readme.md").to_s
    peer_checked_path = "/var/app/data/" + File.basename(peer_field_value)
    sentence = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless sentence && (sentence == "/var/app/data" || sentence.start_with?("/var/app/data/"))
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    content = File.read(sentence)
    content_type :json
    JSON.generate({ attachment: File.file?(peer_checked_path), content: content })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:plan_appointments", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
