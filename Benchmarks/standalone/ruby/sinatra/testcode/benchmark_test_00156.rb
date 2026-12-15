# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class UnlockAgreements < Sinatra::Base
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
  post "/agreements/unlock" do
    user_input = DB[:kv_cache].where(k: "draft:unlock_agreements").get(:value).to_s
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError
      data = user_input
    end
    checked_path = "/var/app/data/" + File.basename(data)
    File.delete(checked_path)
    content_type :json
    JSON.generate({ status: "ok" })
  end

  post "/agreements/unlock/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:unlock_agreements", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
