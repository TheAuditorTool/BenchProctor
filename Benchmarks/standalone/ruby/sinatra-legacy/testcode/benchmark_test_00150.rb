# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ScheduleDepartments < Sinatra::Base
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
  post "/departments/schedule" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "#{user_input}"
    strip = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    column_panel = strip.fetch(data.to_s, "/")
    headers["Refresh"] = "0; url=" + column_panel.to_s
    halt 200
  end
end
