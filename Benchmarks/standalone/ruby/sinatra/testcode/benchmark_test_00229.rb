# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class SplitProducts < Sinatra::Base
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
  post "/products/split" do
    user_input = params[:multipart_field].to_s
    cookie_value = Rack::Utils.escape(user_input.to_s)
    headers["Set-Cookie"] = "session=" + cookie_value + "; Path=/; Secure; HttpOnly; SameSite=Strict"
    peer_field_value = (request.env["HTTP_X_LOCALE"] || "en").to_s
    response.set_cookie(:locale, { value: peer_field_value, secure: true, httponly: true, same_site: :lax })
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
