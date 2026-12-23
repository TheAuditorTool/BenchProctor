# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "fileutils"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class PinDiscounts < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:pin_discounts").get(:value).to_s
    data = "#{user_input}"
    sample_group = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless sample_group && (sample_group == "/var/app/data" || sample_group.start_with?("/var/app/data/"))
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    FileUtils.cp(sample_group.to_s, "/var/app/archive/" + File.basename(sample_group.to_s))
    content_type :json
    JSON.generate({ archived: true })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:pin_discounts", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
