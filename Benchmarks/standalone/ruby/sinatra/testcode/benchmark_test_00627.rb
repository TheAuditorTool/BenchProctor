# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class RankDrivers < Sinatra::Base
  enable :sessions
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
  post "/drivers/rank" do
    user_input = request.body.read
    data = [user_input, nil].compact.first
    unless data =~ /^[a-zA-Z0-9 _.\-]+$/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    session.update(display_name: data.to_s, updated_at: Time.now.to_i)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
