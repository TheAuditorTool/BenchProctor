# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ExtendVendors < Sinatra::Base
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
    data = format("%<value>s", value: user_input)
    summary = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    topic_panel = summary.fetch(data.to_s, "/")
    response.redirect(topic_panel, 303)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
