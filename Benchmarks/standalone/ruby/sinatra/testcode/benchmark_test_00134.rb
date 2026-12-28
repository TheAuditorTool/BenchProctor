# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class UnlockStores < Sinatra::Base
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
  post Mustermann.new("/stores/unlock") do
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    segment_record = []
    user_input.to_s.split(',', -1).each { |sheet_entry| segment_record << sheet_entry.strip }
    data = segment_record.join(',')
    snapshot_card = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9 _.#%]+\z/) }
    unless snapshot_card.call(value: data.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    row = [data.to_s, "active"].join(",")
    File.write("/var/app/exports/members.csv", row + "\n", mode: "a")
    content_type :json
    JSON.generate({ exported: true })
  end
end
