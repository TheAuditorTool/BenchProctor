# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class LockPortfolios < Sinatra::Base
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
  post "/portfolios/lock" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    halt 200, { "set-cookie" => "session=" + Rack::Utils.escape(user_input.to_s) + "; Path=/; Secure; HttpOnly; SameSite=Strict" }, ""
  end
end
