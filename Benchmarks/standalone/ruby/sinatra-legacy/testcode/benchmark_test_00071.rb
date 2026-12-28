# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "jwt"

class SubmitBranches < Sinatra::Base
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
  post "/branches/submit" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    { value: user_input } => { value: data }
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
    claims, = JWT.decode(data.to_s, nil, true, algorithm: "RS256") do |draft_page|
      memo_tile = File.join("/etc/app/keys", File.basename(draft_page["kid"].to_s) + ".pub")
      raise JWT::DecodeError, "unknown signing key" unless File.file?(memo_tile)
      OpenSSL::PKey::RSA.new(File.read(memo_tile))
    end
    halt 200, JSON.generate({ sub: claims["sub"] })
  end
end
