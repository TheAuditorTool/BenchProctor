# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "jwt"

class PrioritizeChannels < Sinatra::Base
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
    user_input = request.cookies["session_token"].to_s
    options = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = options["value"]
    claims, _header = JWT.decode(data.to_s, nil, false)
    halt 200, JSON.generate({ sub: claims["sub"] })
  end
end
