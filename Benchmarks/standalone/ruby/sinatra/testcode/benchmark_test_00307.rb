# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "csv"

class PinReservations < Sinatra::Base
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
    user_input = request.env["HTTP_USER_AGENT"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    summary = []
    user_input.to_s.split(',', -1).each { |part_row| summary << part_row.strip }
    data = summary.join(',')
    memo_card = data.to_s
    memo_card = "'" + memo_card if memo_card.start_with?("=", "+", "-", "@", "\t", "\r")
    CSV.open("/var/data/output.csv", "a") { |csv| csv << [memo_card, "data"] }
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
