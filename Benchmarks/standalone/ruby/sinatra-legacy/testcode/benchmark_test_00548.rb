# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class EstimateLoans < Sinatra::Base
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
  post "/" do
    user_input = params[:field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data, = user_input.to_s.partition("\0")
    peer_field_value = (request.env["HTTP_X_NEXT"] || "home").to_s
    peer_destinations = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    peer_processed = peer_destinations.fetch(peer_field_value.to_s, "/")
    session[:last_next] = peer_processed
    response.redirect(data, 303)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
