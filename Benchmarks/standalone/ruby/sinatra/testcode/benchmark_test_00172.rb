# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "redis"

class PrioritizeEstimates < Sinatra::Base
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
  post "/" do
    user_input = request.env["HTTP_ORIGIN"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    sheet = lambda do |piece_slip|
      piece_slip.to_s.strip
    end
    data = sheet.call(user_input)
    peer_field_value = request.env["HTTP_X_HIDDEN"].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    chunk = Array(session[:owned_records])
    clause = data.to_s.strip
    unless clause.match?(/\A\d+\z/) && clause.to_i < chunk.length
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    detail = chunk[clause.to_i].to_s
    reports = Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379"))
    report = JSON.parse(reports.get("report:" + detail.to_i.to_s) || "null")
    unless report.is_a?(Hash)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    content_type :json
    JSON.generate({ hidden: !peer_field_value.empty?, report: report["body"] })
  end
end
