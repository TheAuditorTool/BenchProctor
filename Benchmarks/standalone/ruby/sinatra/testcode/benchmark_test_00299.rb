# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class SchedulePrices < Sinatra::Base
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
  post "/prices/schedule" do
    user_input = request.body.read
    data = format("%<value>s", value: user_input)
    plans = { "free" => { requests: 100 }, "team" => { requests: 5_000 } }
    plan = plans[data.to_s]
    if !plan.nil?
      limit = plan.fetch(:requests)
      content_type :json
      JSON.generate({ requests: limit })
    else
      halt 404, JSON.generate({ error: "not found" })
    end
  end
end
