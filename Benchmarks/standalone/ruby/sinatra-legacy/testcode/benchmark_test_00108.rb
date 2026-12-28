# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class SplitDiscounts < Sinatra::Base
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
  post "/discounts/split" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    content = { "value" => user_input }
    data = content.fetch("value", "")
    cookie_value = Rack::Utils.escape(data.to_s)
    headers["Set-Cookie"] = "session=" + cookie_value + "; Path=/; HttpOnly; SameSite=Strict"
    peer_field_value = (request.env["HTTP_X_THEME"] || "light").to_s
    response.set_cookie("__Host-theme", { value: peer_field_value, path: "/", secure: true, httponly: true, same_site: :lax })
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
