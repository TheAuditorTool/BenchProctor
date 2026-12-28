# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "csv"

class PublishBudgets < Sinatra::Base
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
  post Mustermann.new("/budgets/publish") do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    quote = []
    user_input.to_s.split(',', -1).each { |slot_unit| quote << slot_unit.strip }
    data = quote.join(',')
    unless data =~ /\A[^<>]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    CSV.open("/var/data/output.csv", "a") { |csv| csv << [data, "data"] }
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
