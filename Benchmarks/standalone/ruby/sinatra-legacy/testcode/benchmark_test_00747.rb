# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "open3"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RestoreProducts < Sinatra::Base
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
  post Mustermann.new("/products/restore") do
    user_input = DB[:kv_cache].where(k: "draft:restore_products").get(:value).to_s
    data = "#{user_input}"
    unless data =~ /\A[a-zA-Z0-9_.%]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    processed = data
    output, status = Open3.capture2("sh", stdin_data: "ping -c 1 -- " + processed.to_s + "\n")
    content_type :json
    JSON.generate({ output: output, exit_status: status.exitstatus })
  end

  post Mustermann.new("/products/restore/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:restore_products", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
