# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class RescheduleRatings < Sinatra::Base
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
  post Mustermann.new("/ratings/reschedule") do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    peer_field_value = (params[:locale] || "en").to_s
    response.set_cookie("__Secure-locale", { value: peer_field_value, secure: true, httponly: true, same_site: :lax })
    halt 200, { "set-cookie" => "__Host-session=" + Rack::Utils.escape(data.to_s) + "; Path=/; Secure; HttpOnly; SameSite=Strict" }, ""
  end
end
