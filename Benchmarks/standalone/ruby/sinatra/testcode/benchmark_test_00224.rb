# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "jwt"
require "base64"

class UpdateLots < Sinatra::Base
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
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    row = { payload: user_input.to_s }
    data = row.fetch(:payload)
    peer_field_value = request.env["HTTP_X_DEVICE_TOKEN"].to_s
    unless peer_field_value.empty?
      begin
        peer_claimed, = JWT.decode(peer_field_value, nil, true, algorithm: "RS256") do |peer_fields|
          peer_key_file = File.join("/etc/app/keys/device", File.basename(peer_fields["kid"].to_s) + ".pub")
          raise JWT::DecodeError, "unknown signing key" unless File.file?(peer_key_file)
          OpenSSL::PKey::RSA.new(File.read(peer_key_file))
        end
        session[:device] = peer_claimed["sub"].to_s
      rescue JWT::DecodeError
        halt 401, JSON.generate({ error: "invalid device token" })
        return
      end
    end
    payload_b64, field_piece = data.to_s.split(".", 2)
    chunk = [ENV.fetch("INVITE_SIGNING_KEY"), ENV["INVITE_SIGNING_KEY_PREVIOUS"]].compact
    part = chunk.any? { |tile| Rack::Utils.secure_compare(Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", tile, payload_b64.to_s), padding: false), field_piece.to_s) }
    unless part
      halt 403, JSON.generate({ error: "invalid invite" })
      return
    end
    invite = Rack::Utils.parse_query(Base64.urlsafe_decode64(payload_b64.to_s))
    content_type :json
    JSON.generate({ email: invite["email"], team: invite["team"] })
  end
end
