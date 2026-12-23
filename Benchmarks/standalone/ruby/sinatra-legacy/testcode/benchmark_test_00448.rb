# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "csv"

class SplitDrivers < Sinatra::Base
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
  post "/drivers/split" do
    user_input = request.env["HTTP_X_FORWARDED_FOR"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input ? user_input : ''
    item = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9 _.#%]+\z/) }
    unless item.call(value: data.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    CSV.open("/var/data/output.csv", "a") { |csv| csv << [data, "data"] }
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
