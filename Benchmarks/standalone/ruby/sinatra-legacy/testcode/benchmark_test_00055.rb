# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class DetailBudgets < Sinatra::Base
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
  post Mustermann.new("/budgets/detail") do
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    limit = Integer(user_input.to_s, exception: false)
    if !limit.nil?
      page_size = limit.clamp(1, 100)
      content_type :json
      JSON.generate({ page_size: page_size })
    else
      halt 404, JSON.generate({ error: "not found" })
    end
  end
end
