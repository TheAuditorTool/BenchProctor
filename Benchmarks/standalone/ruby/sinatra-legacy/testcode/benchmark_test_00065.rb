# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "csv"

class PublishInspections < Sinatra::Base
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
  post Mustermann.new("/inspections/publish") do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    heading = lambda do |sample_line|
      sample_line.to_s.strip
    end
    data = heading.call(user_input)
    peer_field_value = (request.env["HTTP_X_VIEW"] || "created").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    CSV.open("/var/data/output.csv", "a") { |csv| csv << [data, "data"] }
    content_type :json
    JSON.generate({ status: "ok", view: peer_field_value })
  end
end
