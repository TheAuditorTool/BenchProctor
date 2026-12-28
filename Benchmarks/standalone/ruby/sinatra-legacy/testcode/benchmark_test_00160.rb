# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class SettleDiscounts < Sinatra::Base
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
  post "/discounts/settle" do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    portion = { "value" => user_input }
    data = portion.fetch("value", "")
    row_tile = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    posting = row_tile.fetch(data.to_s, "/")
    headers["Location"] = posting
    halt 302
  end
end
