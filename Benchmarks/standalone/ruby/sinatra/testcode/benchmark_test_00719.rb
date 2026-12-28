# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PrioritizeArticles < Sinatra::Base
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
  post "/articles/prioritize" do
    user_input = request.env["HTTP_HOST"].to_s
    data, = user_input.to_s.partition("\0")
    peer_field_value = (params[:theme] || "light").to_s
    response.set_cookie("__Secure-theme", { value: peer_field_value, secure: true, httponly: true, same_site: :lax })
    response.set_cookie("__Secure-session", { value: data, secure: true, httponly: true, same_site: :strict })
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
