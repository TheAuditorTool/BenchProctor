# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class TallyPrices < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = [user_input, nil].compact.first
    peer_field_value = (request.env["HTTP_X_WEIGHT"] || "2").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    caption = Float(data, exception: false).to_s
    eval(caption)
    content_type :json
    JSON.generate({ status: "ok", weight: peer_parsed_num })
  end
end
