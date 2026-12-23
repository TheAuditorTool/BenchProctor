# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ExtendTrips < Sinatra::Base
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
  post "/trips/extend" do
    user_input = request.body.read
    data = user_input.split(/[ \t]+/).join(" ")
    peer_field_value = (params[:weight] || "2").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    element = Float(data, exception: false).to_s
    eval(element)
    content_type :json
    JSON.generate({ status: "ok", weight: peer_parsed_num })
  end
end
