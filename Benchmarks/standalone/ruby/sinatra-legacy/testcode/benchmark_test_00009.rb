# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "redis"

class ReopenProducts < Sinatra::Base
  enable :sessions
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
  post "/products/reopen" do
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    row_lot = lambda do |extent_entry|
      extent_entry.to_s.strip
    end
    data = row_lot.call(user_input)
    peer_field_value = request.env["HTTP_X_ARCHIVED"].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    session[:last_archived] = !peer_field_value.empty?
    unless session[:role].to_s == "admin"
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    reports = Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379"))
    report = JSON.parse(reports.get("report:" + data.to_i.to_s) || "null")
    unless report.is_a?(Hash)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    content_type :json
    JSON.generate({ report: report["body"] })
  end
end
