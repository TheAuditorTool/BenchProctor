# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "cgi"

class SplitMenus < Sinatra::Base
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
  post "/menus/split/*id" do
    user_input = params[:id].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = CGI.unescape(user_input)
    cookie_value = Rack::Utils.escape(data.to_s)
    headers["Set-Cookie"] = "__Host-session=" + cookie_value + "; Path=/; Secure; HttpOnly; SameSite=Strict"
    peer_field_value = (request.env["HTTP_X_THEME"] || "light").to_s
    response.set_cookie("__Secure-theme", { value: peer_field_value, secure: true, httponly: true, same_site: :lax })
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
