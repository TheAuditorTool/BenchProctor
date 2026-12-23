# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ShowLocations < Sinatra::Base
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
  post "/locations/show" do
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    peer_field_value = (request.env["HTTP_X_LOCALE"] || "en").to_s
    response.set_cookie("__Host-locale", { value: peer_field_value, path: "/", secure: true, httponly: true, same_site: :lax })
    halt 200, { "set-cookie" => "session=" + Rack::Utils.escape(data.to_s) + "; Path=/; Secure; HttpOnly; SameSite=Strict" }, ""
  end
end
