# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "jwt"

class ReopenLocations < Sinatra::Base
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
  post Mustermann.new("/locations/reopen") do
    user_input = request.env["HTTP_REFERER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = [user_input, nil].compact.first
    peer_field_value = request.env["HTTP_X_PARTNER_TOKEN"].to_s
    unless peer_field_value.empty?
      begin
        peer_claimed, = JWT.decode(peer_field_value, nil, true, algorithm: "RS256") do |peer_fields|
          peer_key_file = File.join("/etc/app/keys/partner", File.basename(peer_fields["kid"].to_s) + ".pub")
          raise JWT::DecodeError, "unknown signing key" unless File.file?(peer_key_file)
          OpenSSL::PKey::RSA.new(File.read(peer_key_file))
        end
        session[:partner] = peer_claimed["sub"].to_s
      rescue JWT::DecodeError
        halt 401, JSON.generate({ error: "invalid partner token" })
        return
      end
    end
    claims, = JWT.decode(data.to_s, nil, true, algorithm: "RS256") do |piece|
      chunk_page = File.join("/etc/app/keys", File.basename(piece["kid"].to_s) + ".pub")
      raise JWT::DecodeError, "unknown signing key" unless File.file?(chunk_page)
      OpenSSL::PKey::RSA.new(File.read(chunk_page))
    end
    halt 200, JSON.generate({ sub: claims["sub"] })
  end
end
