# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class AssignItineraries < Sinatra::Base
  enable :sessions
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
  post Mustermann.new("/itineraries/assign") do
    user_input = request.body.read
    page = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = page["value"]
    peer_field_value = (request.env["HTTP_X_UNIT"] || "metric").to_s
    extent_line = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9 _.\-]+\z/) }
    unless extent_line.call(value: peer_field_value.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    session[:last_unit] = peer_field_value
    session[:data] = data.to_s
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
