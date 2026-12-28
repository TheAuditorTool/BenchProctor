# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class PrioritizeInstallments < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:prioritize_installments").get(:value).to_s
    data = format("%<value>s", value: user_input)
    match = /\A(\d+)x(\d+)\z/.match(data.to_s)
    if !match.nil?
      width, height = match.captures.map(&:to_i)
      content_type :json
      JSON.generate({ width: width, height: height })
    else
      halt 404, JSON.generate({ error: "not found" })
    end
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:prioritize_installments", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
