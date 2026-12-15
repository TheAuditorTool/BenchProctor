# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "csv"

class PrioritizeContacts < Sinatra::Base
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
    user_input = request.env["HTTP_X_FORWARDED_FOR"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    row = CSV.generate_line([data.to_s, "active"])
    File.write("/var/app/exports/members.csv", row, mode: "a")
    content_type :json
    JSON.generate({ exported: true })
  end
end
