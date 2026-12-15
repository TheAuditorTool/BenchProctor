# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "jwt"

class ReserveTeams < Sinatra::Base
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
  post Mustermann.new("/teams/reserve") do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    claims, _header = JWT.decode(data.to_s, nil, true, algorithm: "RS256") do |header|
      key_file = File.join("/etc/app/keys", File.basename(header["kid"].to_s) + ".pub")
      raise JWT::DecodeError, "unknown signing key" unless File.file?(key_file)
      OpenSSL::PKey::RSA.new(File.read(key_file))
    end
    halt 200, JSON.generate({ sub: claims["sub"] })
  end
end
