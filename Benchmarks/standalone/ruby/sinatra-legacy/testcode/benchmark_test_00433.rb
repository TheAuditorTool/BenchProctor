# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class RankArticles < Sinatra::Base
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
  post Mustermann.new("/articles/rank") do
    user_input = request.env["HTTP_ACCEPT"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input, nil].compact.first
    response.redirect(data, 303)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
