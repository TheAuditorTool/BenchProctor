# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PlanSubscriptions < Sinatra::Base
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
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = +""
    data << user_input.to_s
    sheet = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    snapshot_column = sheet.fetch(data.to_s, "/")
    redirect snapshot_column
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
