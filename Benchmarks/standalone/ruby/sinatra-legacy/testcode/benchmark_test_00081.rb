# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PausePurchases < Sinatra::Base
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
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    { value: user_input } => { value: data }
    limit = Integer(data.to_s, exception: false)
    page_size = limit.clamp(1, 100)
    content_type :json
    JSON.generate({ page_size: page_size })
  end
end
