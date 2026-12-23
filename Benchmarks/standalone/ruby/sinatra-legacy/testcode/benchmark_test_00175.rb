# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class RestoreAccounts < Sinatra::Base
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
  post Mustermann.new("/accounts/restore") do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |detail| detail.provided? && detail.basic? ? detail.username : "" }.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    element_batch = { payload: user_input.to_s }
    data = element_batch.fetch(:payload)
    plans = { "free" => { requests: 100 }, "team" => { requests: 5_000 } }
    plan = plans.fetch(data.to_s, plans["free"])
    limit = plan.fetch(:requests)
    content_type :json
    JSON.generate({ requests: limit })
  end
end
