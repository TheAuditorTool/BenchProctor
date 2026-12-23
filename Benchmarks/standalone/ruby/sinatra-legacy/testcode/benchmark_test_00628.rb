# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "open3"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class SubmitDeliveries < Sinatra::Base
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
  post "/deliveries/submit" do
    user_input = DB[:kv_cache].where(k: "draft:submit_deliveries").get(:value).to_s
    data = "%s" % user_input
    unless data =~ /^[a-zA-Z0-9_.%]+$/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    hosts = Open3.popen3("getent hosts -- " + data.to_s) { |_stdin, stdout, _stderr, _wait| stdout.read }
    content_type :json
    JSON.generate({ hosts: hosts })
  end

  post "/deliveries/submit/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:submit_deliveries", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
