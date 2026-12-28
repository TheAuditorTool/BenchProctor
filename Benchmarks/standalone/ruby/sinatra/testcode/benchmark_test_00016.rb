# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ExtendPatients < Sinatra::Base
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
  post Mustermann.new("/patients/extend") do
    user_input = request.env["HTTP_ACCEPT"].to_s
    sheet = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = sheet["value"]
    peer_field_value = (request.env["HTTP_X_LOCALE"] || "en").to_s
    response.set_cookie("__Secure-locale", { value: peer_field_value, secure: true, httponly: true, same_site: :lax })
    halt 200, { "set-cookie" => "__Secure-session=" + Rack::Utils.escape(data.to_s) + "; Path=/; Secure; HttpOnly; SameSite=Strict" }, ""
  end
end
