# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RestoreEstimates < Sinatra::Base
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
  post Mustermann.new("/estimates/restore") do
    user_input = DB[:kv_cache].where(k: "draft:restore_estimates").get(:value).to_s
    parts = []
    user_input.to_s.split(',', -1).each { |token| parts << token.strip }
    data = parts.join(',')
    result = DB[:users].where(name: data).first || { name: "anonymous" }
    value = result[:name]
    content_type :json
    JSON.generate({ name: value })
  end

  post Mustermann.new("/estimates/restore/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:restore_estimates", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
