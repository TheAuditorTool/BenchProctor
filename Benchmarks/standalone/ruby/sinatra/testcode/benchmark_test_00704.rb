# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "shellwords"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RestoreForecasts < Sinatra::Base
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
  post "/forecasts/restore" do
    user_input = DB[:kv_cache].where(k: "draft:restore_forecasts").get(:value).to_s
    tokens = user_input.split(',')
    data = tokens.join(' ')
    processed = Shellwords.escape(data)
    pid = Process.spawn("ping -c 1 -- " + processed)
    _, status = Process.wait2(pid)
    content_type :json
    JSON.generate({ exit_status: status.exitstatus })
  end

  post "/forecasts/restore/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:restore_forecasts", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
