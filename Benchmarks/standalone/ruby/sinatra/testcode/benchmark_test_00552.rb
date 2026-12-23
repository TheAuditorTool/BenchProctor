# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class AssignExpenses < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    peer_field_value = (params[:locale] || "en").to_s
    response.set_cookie(:locale, { value: peer_field_value, secure: true, httponly: true, same_site: :lax })
    response.add_header("set-cookie", Rack::Utils.set_cookie_header("session", { value: data, secure: true, httponly: true, same_site: :strict }))
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
