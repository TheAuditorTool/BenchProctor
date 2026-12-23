# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "open3"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class AssignPurchases < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:assign_purchases").get(:value).to_s
    data = "%s" % user_input
    unless %w[ls cat date whoami].include?(data.to_s)
      halt 400, JSON.generate({ error: "forbidden" })
      return
    end
    hosts = Open3.popen3(data.to_s) { |_stdin, stdout, _stderr, _wait| stdout.read }
    content_type :json
    JSON.generate({ hosts: hosts })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:assign_purchases", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
