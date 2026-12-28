# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "jwt"

class PauseReturns < Sinatra::Base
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
  post "/returns/pause" do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    title = { value: user_input.to_s }
    data = title[:value]
    peer_field_value = request.env["HTTP_X_CLIENT_TOKEN"].to_s
    unless peer_field_value.empty?
      begin
        peer_claimed, = JWT.decode(peer_field_value, ENV.fetch("CLIENT_TOKEN_KEY"), true, algorithm: "HS256")
        session[:client] = peer_claimed["sub"].to_s
      rescue JWT::DecodeError
        halt 401, JSON.generate({ error: "invalid client token" })
        return
      end
    end
    claims, = JWT.decode(data.to_s, OpenSSL::PKey::RSA.new(File.read("/etc/app/jwt_signing.pub")), true, algorithm: "RS256")
    halt 200, JSON.generate({ sub: claims["sub"] })
  end
end
