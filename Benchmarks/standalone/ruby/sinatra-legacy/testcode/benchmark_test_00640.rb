# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "jwt"
require "base64"

class RescheduleBookings < Sinatra::Base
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
  post Mustermann.new("/bookings/reschedule") do
    user_input = params[:field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "#{user_input}"
    peer_field_value = request.env["HTTP_X_CLIENT_TOKEN"].to_s
    unless peer_field_value.empty?
      begin
        peer_claimed, = JWT.decode(peer_field_value, ENV.fetch("CLIENT_TOKEN_KEY"), true, algorithm: "HS256", iss: "https://issuer.internal", verify_iss: true, aud: "client", verify_aud: true)
        session[:client] = peer_claimed["sub"].to_s
      rescue JWT::DecodeError
        halt 401, JSON.generate({ error: "invalid client token" })
        return
      end
    end
    payload_b64, = data.to_s.split(".", 2)
    invite = Rack::Utils.parse_query(Base64.urlsafe_decode64(payload_b64.to_s))
    content_type :json
    JSON.generate({ email: invite["email"], team: invite["team"] })
  end
end
