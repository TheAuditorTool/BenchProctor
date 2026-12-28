# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "csv"

class SplitAppointments < Sinatra::Base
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
    data = user_input.split(/[ \t]+/).join(" ")
    excerpt = data.to_s
    excerpt = "'" + excerpt if excerpt.start_with?("=", "+", "-", "@", "\t", "\r")
    CSV.open("/var/data/output.csv", "a") { |csv| csv << [excerpt, "data"] }
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
