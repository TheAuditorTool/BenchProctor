# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class SuspendMenus < Sinatra::Base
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
  post "/menus/suspend" do
    user_input = request.env["HTTP_ACCEPT"].to_s
    card = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = card["value"]
    piece_lot = Float(data, exception: false).to_s
    session[:data] = piece_lot.to_s
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
