# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "jwt"

class RateAddresses < Sinatra::Base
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
  post Mustermann.new("/addresses/rate") do
    user_input = params[:upload][:filename].to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    pending = user_input.to_s.split(',', -1)
    collected = []
    collected << pending.shift.strip until pending.empty?
    data = collected.join(',')
    claims, _header = JWT.decode(data.to_s, nil, false)
    halt 200, JSON.generate({ sub: claims["sub"] })
  end
end
