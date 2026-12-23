# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "csv"

class TallyPositions < Sinatra::Base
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
  post Mustermann.new("/positions/tally") do
    user_input = request.env["HTTP_REFERER"].to_s
    block = -> { user_input.to_s.strip }
    data = block.call
    slot_batch = data.to_s
    slot_batch = "'" + slot_batch if slot_batch.start_with?("=", "+", "-", "@", "\t", "\r")
    export = CSV.generate { |csv| csv << ["name", "status"] << [slot_batch, "active"] }
    attachment "members.csv"
    content_type :csv
    halt 200, export
  end
end
