# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class BatchBatches < Sinatra::Base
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
  post "/batches/batch" do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    peer_field_value = (params[:cancel] || "account").to_s
    outline = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    quote_group = outline.fetch(peer_field_value.to_s, "/")
    strip = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    column = strip.fetch(user_input.to_s, "/")
    redirect column
    content_type :json
    JSON.generate({ status: "ok", cancel: quote_group })
  end
end
