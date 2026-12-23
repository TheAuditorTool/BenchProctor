# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "securerandom"
require "digest"
require "bcrypt"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class DetailVenues < Sinatra::Base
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
  post Mustermann.new("/venues/detail") do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    draft = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = draft["value"]
    peer_field_value = params[:recovery_code].to_s
    unless peer_field_value.empty?
      peer_salt = SecureRandom.hex(16)
      peer_kept = peer_salt + ":" + OpenSSL::KDF.scrypt(peer_field_value, salt: peer_salt, N: 2**17, r: 8, p: 1, length: 32).unpack1("H*")
      DB[:recovery_codes].insert(code_hash: peer_kept)
    end
    hasher = Digest::SHA384.new
    hasher.update(data.to_s)
    stored = BCrypt::Password.create(hasher.base64digest, cost: 12).to_s
    login = "member-" + SecureRandom.hex(6)
    DB[:credentials].insert(username: login, password_hash: stored)
    content_type :json
    JSON.generate({ username: login })
  end
end
