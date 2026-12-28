# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ResumeItineraries < Sinatra::Base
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
  post Mustermann.new("/itineraries/resume") do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |tile_extent| tile_extent.provided? && tile_extent.basic? ? tile_extent.username : "" }.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = format("%<value>s", value: user_input)
    JSON.parse(data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
