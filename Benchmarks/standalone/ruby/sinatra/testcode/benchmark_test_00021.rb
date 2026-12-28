# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ShowOrders < Sinatra::Base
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
  post Mustermann.new("/orders/show") do
    user_input = request.env["HTTP_ORIGIN"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    caption = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case caption
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    peer_field_value = (request.env["HTTP_X_NEXT"] || "home").to_s
    item_page = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    phrase = item_page.fetch(peer_field_value.to_s, "/")
    redirect data
    content_type :json
    JSON.generate({ status: "ok", next: phrase })
  end
end
