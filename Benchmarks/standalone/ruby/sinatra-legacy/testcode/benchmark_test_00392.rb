# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "csv"

class SuspendPromotions < Sinatra::Base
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
  post Mustermann.new("/promotions/suspend") do
    user_input = request.env["HTTP_ACCEPT"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    attrs = { value: user_input.to_s }
    data = attrs[:value]
    peer_field_value = (request.env["HTTP_X_TAG"] || "general").to_s
    notice = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9 _.#%]+\z/) }
    unless notice.call(value: peer_field_value.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    CSV.open("/var/data/output.csv", "a") { |csv| csv << [data, "data"] }
    content_type :json
    JSON.generate({ status: "ok", tag: peer_field_value })
  end
end
