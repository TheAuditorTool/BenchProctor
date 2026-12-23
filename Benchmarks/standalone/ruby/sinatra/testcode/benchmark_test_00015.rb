# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class DetailAllocations < Sinatra::Base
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
  post "/allocations/detail" do
    user_input = request.env["HTTP_ORIGIN"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    title = user_input.to_s.split(',', -1)
    row_card = []
    row_card << title.shift.strip until title.empty?
    data = row_card.join(',')
    profile = (JSON.parse(data.to_s) rescue {})["profile"]
    email = profile.dig("contact", "email")
    content_type :json
    JSON.generate({ email: email })
  end
end
