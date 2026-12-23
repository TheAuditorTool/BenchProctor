# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "jwt"
require "base64"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class PrioritizeRatings < Sinatra::Base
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
  post "/" do
    user_input = DB[:kv_cache].where(k: "draft:prioritize_ratings").get(:value).to_s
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
    payload_b64, section = data.to_s.split(".", 2)
    tile_leaf = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", ENV.fetch("INVITE_SIGNING_KEY"), payload_b64.to_s), padding: false)
    unless Rack::Utils.secure_compare(tile_leaf, section.to_s)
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

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:prioritize_ratings", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
