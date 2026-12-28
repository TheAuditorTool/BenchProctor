# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class SchedulePurchases < Sinatra::Base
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
    user_input = request.env["HTTP_REFERER"].to_s
    part = user_input.to_s.split(',', -1)
    item_card = []
    item_card << part.shift.strip until part.empty?
    data = item_card.join(',')
    plans = { "free" => { requests: 100 }, "team" => { requests: 5_000 } }
    plan = plans.fetch(data.to_s, plans["free"])
    limit = plan.fetch(:requests)
    content_type :json
    JSON.generate({ requests: limit })
  end
end
