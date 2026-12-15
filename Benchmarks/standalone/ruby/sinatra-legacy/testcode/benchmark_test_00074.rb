# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "jwt"

class ListShipments < Sinatra::Base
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
  post Mustermann.new("/shipments/list") do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    attrs = { value: user_input.to_s }
    data = attrs[:value]
    claims, _header = JWT.decode(data.to_s, nil, false)
    halt 200, JSON.generate({ sub: claims["sub"] })
  end
end
