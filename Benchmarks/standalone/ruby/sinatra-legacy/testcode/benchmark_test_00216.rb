# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "csv"

class PublishEstimates < Sinatra::Base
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
  post Mustermann.new("/estimates/publish") do
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[0, 1_048_576]
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    CSV.open("/var/data/output.csv", "a") { |csv| csv << [data, "data"] }
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
