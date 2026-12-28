# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PriceCourses < Sinatra::Base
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
  post "/courses/price" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    data = [user_input].pack("H*").force_encoding("UTF-8") rescue user_input
    response.add_header("set-cookie", Rack::Utils.set_cookie_header("__Secure-session", { value: data, secure: true, httponly: true, same_site: :strict }))
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
