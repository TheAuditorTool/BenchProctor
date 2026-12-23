# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ReconcileParcels < Sinatra::Base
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
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = sprintf("%s", user_input)
    peer_field_value = (params[:back] || "orders").to_s
    subject = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    field_row = subject.fetch(peer_field_value.to_s, "/")
    redirect data
    content_type :json
    JSON.generate({ status: "ok", back: field_row })
  end
end
