# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class RatePayments < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    column = []
    user_input.to_s.split(',', -1).each { |content_stack| column << content_stack.strip }
    data = column.join(',')
    unless data =~ /\A[^<>]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    row = [data.to_s, "active"].join(",")
    File.write("/var/app/exports/members.csv", row + "\n", mode: "a")
    content_type :json
    JSON.generate({ exported: true })
  end
end
