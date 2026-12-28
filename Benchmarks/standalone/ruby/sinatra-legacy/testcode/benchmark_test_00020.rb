# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ApproveSubscriptions < Sinatra::Base
  enable :logging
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
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.gsub("\u0000", "")
    element = Float(data, exception: false).to_s
    logger.info("Action: " + element)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
