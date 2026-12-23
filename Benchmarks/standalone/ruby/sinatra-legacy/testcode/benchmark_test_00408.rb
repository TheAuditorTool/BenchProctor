# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "bcrypt"
require "base64"
require "securerandom"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ReopenRatings < Sinatra::Base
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
  post "/ratings/reopen" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    peer_field_value = request.env["HTTP_X_RECOVERY_CODE"].to_s
    unless peer_field_value.empty?
      peer_kept = BCrypt::Password.create(peer_field_value, cost: 12).to_s
      DB[:recovery_codes].insert(code_hash: peer_kept)
    end
    pepper = File.read("/run/secrets/password_pepper").strip
    peppered = OpenSSL::HMAC.digest("SHA256", pepper, data.to_s)
    stored = BCrypt::Password.create(Base64.strict_encode64(peppered), cost: 12).to_s
    login = "member-" + SecureRandom.hex(6)
    DB[:credentials].insert(username: login, password_hash: stored)
    content_type :json
    JSON.generate({ username: login })
  end
end
