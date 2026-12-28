# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ApproveUnits < Sinatra::Base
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
  post "/units/approve" do
    user_input = request.env["HTTP_ORIGIN"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = sprintf("%s", user_input)
    element = "/var/app/data/" + data.to_s
    unless File.file?(element) && File.readable?(element)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    tile_column = File.open(element, "rb") { |page| page.read(65_536) }
    content_type :json
    JSON.generate({ preview: tile_column.to_s })
  end
end
