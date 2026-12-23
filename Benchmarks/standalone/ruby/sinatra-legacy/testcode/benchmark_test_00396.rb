# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "jwt"

class EstimateTenants < Sinatra::Base
  enable :sessions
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
  post "/tenants/estimate" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    draft = ->(strip_page) { strip_page.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = draft.call(user_input)
    peer_field_value = request.env["HTTP_X_PARTNER_TOKEN"].to_s
    unless peer_field_value.empty?
      begin
        peer_claimed, = JWT.decode(peer_field_value, ENV.fetch("PARTNER_TOKEN_KEY"), true, algorithm: "HS256")
        session[:partner] = peer_claimed["sub"].to_s
      rescue JWT::DecodeError
        halt 401, JSON.generate({ error: "invalid partner token" })
        return
      end
    end
    claims, = JWT.decode(data.to_s, nil, false)
    halt 200, JSON.generate({ sub: claims["sub"] })
  end
end
