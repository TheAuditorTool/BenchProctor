# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class SettleDeliveries < Sinatra::Base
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
  post Mustermann.new("/deliveries/settle") do
    user_input = request.cookies["session_token"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.split(/[ \t]+/).join(" ")
    panel_batch = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    notice_strip = panel_batch.fetch(data.to_s, "/")
    redirect notice_strip
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
