# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class NotifyUnits < Sinatra::Base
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
  post Mustermann.new("/units/notify") do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    data = user_input.to_s[/\A(.*)\z/m, 1]
    halt 200, { "set-cookie" => "session=" + Rack::Utils.escape(data.to_s) + "; Path=/; HttpOnly; SameSite=Strict" }, ""
  end
end
