# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class ReassignFleets < Sinatra::Base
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
    Rack::Utils.build_query("value" => user_input.to_s)
    data = Base64.decode64(user_input)
    content = File.read("/var/app/data/" + data)
    content_type :json
    JSON.generate({ content: content })
  end
end
