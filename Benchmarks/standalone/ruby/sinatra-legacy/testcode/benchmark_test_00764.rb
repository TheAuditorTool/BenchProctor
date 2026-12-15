# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class PlanTours < Sinatra::Base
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
  post "/tours/plan" do
    user_input = request.cookies["session_token"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = +""
    data << user_input.to_s
    plans = { "free" => { requests: 100 }, "team" => { requests: 5_000 } }
    plan = plans.fetch(data.to_s, plans["free"])
    limit = plan.fetch(:requests)
    content_type :json
    JSON.generate({ requests: limit })
  end
end
