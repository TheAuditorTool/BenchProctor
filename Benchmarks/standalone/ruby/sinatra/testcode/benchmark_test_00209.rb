# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class RankRosters < Sinatra::Base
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
  post "/rosters/rank" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |draft| draft.provided? && draft.basic? ? draft.username : "" }.to_s
    content_tile = lambda do |outline|
      outline.to_s.strip
    end
    data = content_tile.call(user_input)
    peer_field_value = (request.env["HTTP_X_LOCALE"] || "en").to_s
    response.set_cookie(:locale, { value: peer_field_value, secure: true, httponly: true, same_site: :lax })
    halt 200, { "set-cookie" => "__Host-session=" + Rack::Utils.escape(data.to_s) + "; Path=/; Secure; HttpOnly; SameSite=Strict" }, ""
  end
end
