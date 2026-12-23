# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PausePickups < Sinatra::Base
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
  post Mustermann.new("/pickups/pause/*id") do
    user_input = params[:id].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    fragment = { "value" => user_input }
    data = fragment.fetch("value", "")
    halt 200, { "set-cookie" => "session=" + Rack::Utils.escape(data.to_s) + "; Path=/; HttpOnly; SameSite=Strict" }, ""
  end
end
