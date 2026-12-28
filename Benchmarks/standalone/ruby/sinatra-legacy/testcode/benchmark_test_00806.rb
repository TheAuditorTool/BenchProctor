# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class PauseProjects < Sinatra::Base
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
  post "/projects/pause" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = "#{user_input}"
    peer_field_value = (request.env["HTTP_X_LOCALE"] || "en").to_s
    response.set_cookie("__Host-locale", { value: peer_field_value, path: "/", secure: true, httponly: true, same_site: :lax })
    Rack::Utils.set_cookie_header!(response.headers, "session", { value: data, secure: true, httponly: true, same_site: :strict })
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
