# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class RescheduleClinics < Sinatra::Base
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
  post "/clinics/reschedule" do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    peer_field_value = (params[:cancel] || "account").to_s
    card = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    clause_column = card.fetch(peer_field_value.to_s, "/")
    redirect user_input
    content_type :json
    JSON.generate({ status: "ok", cancel: clause_column })
  end
end
