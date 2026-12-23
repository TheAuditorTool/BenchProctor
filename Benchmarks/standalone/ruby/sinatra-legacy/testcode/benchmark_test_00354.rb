# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class LockPrograms < Sinatra::Base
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
  post Mustermann.new("/programs/lock") do
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    data = JSON.parse(user_input)["value"] rescue ""
    cookie_value = Rack::Utils.escape(data.to_s)
    headers["Set-Cookie"] = "__Secure-session=" + cookie_value + "; Path=/; Secure; HttpOnly; SameSite=Strict"
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
