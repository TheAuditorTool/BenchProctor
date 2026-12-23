# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "csv"

class AssignParcels < Sinatra::Base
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
    content = []
    user_input.to_s.split(',', -1).each { |snapshot_column| content << snapshot_column.strip }
    data = content.join(',')
    peer_field_value = (request.env["HTTP_X_VIEW"] || "created").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    row = CSV.generate_line([data.to_s, "active"])
    File.write("/var/app/exports/members.csv", row, mode: "a")
    content_type :json
    JSON.generate({ view: peer_field_value, exported: true })
  end
end
