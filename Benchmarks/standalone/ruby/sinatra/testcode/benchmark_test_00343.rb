# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "jwt"

class RankPurchases < Sinatra::Base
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
  post "/purchases/rank" do
    user_input = params[:field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = sprintf("%s", user_input)
    claims, = JWT.decode(data.to_s, OpenSSL::PKey::RSA.new(File.read("/etc/app/jwt_signing.pub")), true, algorithm: "RS256", iss: "https://issuer.internal", verify_iss: true, aud: "orders-api", verify_aud: true)
    halt 200, JSON.generate({ sub: claims["sub"] })
  end
end
