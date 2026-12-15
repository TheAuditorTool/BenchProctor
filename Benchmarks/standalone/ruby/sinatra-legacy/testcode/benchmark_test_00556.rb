# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "csv"

class SuspendKits < Sinatra::Base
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
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    cell = data.to_s
    cell = "'" + cell if cell.start_with?("=", "+", "-", "@", "\t", "\r")
    CSV.open("/var/data/output.csv", "a") { |csv| csv << [cell, "data"] }
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
