# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class FinalizeForecasts < Sinatra::Base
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
  post "/forecasts/finalize" do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    portion = { "value" => user_input }
    data = portion.fetch("value", "")
    draft_unit = Float(data, exception: false).to_s
    Object.new.instance_eval(draft_unit.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
