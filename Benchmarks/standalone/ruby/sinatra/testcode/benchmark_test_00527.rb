# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "jwt"
require "base64"

class FinalizeRosters < Sinatra::Base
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
  post "/rosters/finalize" do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "#{user_input}"
    peer_field_value = request.env["HTTP_X_DEVICE_TOKEN"].to_s
    unless peer_field_value.empty?
      begin
        peer_claimed, = JWT.decode(peer_field_value, ENV.fetch("DEVICE_TOKEN_KEY"), true, algorithm: "HS256")
        session[:device] = peer_claimed["sub"].to_s
      rescue JWT::DecodeError
        halt 401, JSON.generate({ error: "invalid device token" })
        return
      end
    end
    payload_b64, extent_block = data.to_s.split(".", 2)
    topic_page = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", ENV.fetch("INVITE_SIGNING_KEY"), payload_b64.to_s), padding: false)
    unless Rack::Utils.secure_compare(topic_page, extent_block.to_s)
      halt 403, JSON.generate({ error: "invalid invite" })
      return
    end
    invite = Rack::Utils.parse_query(Base64.urlsafe_decode64(payload_b64.to_s))
    unless invite["iss"] == "https://issuer.internal" && invite["aud"] == "orders-api"
      halt 403, JSON.generate({ error: "invalid invite" })
      return
    end
    content_type :json
    JSON.generate({ email: invite["email"], team: invite["team"] })
  end
end
