# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "bcrypt"
require "securerandom"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class AssignPickups < Sinatra::Base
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
  post "/pickups/assign" do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.dup.force_encoding("UTF-8").scrub
    peer_field_value = request.env["HTTP_X_BACKUP_CODE"].to_s
    unless peer_field_value.empty?
      peer_kept = BCrypt::Password.create(peer_field_value, cost: 12).to_s
      DB[:backup_codes].insert(code_hash: peer_kept)
    end
    row = SecureRandom.hex(16)
    digest = OpenSSL::KDF.pbkdf2_hmac(data.to_s, salt: row, iterations: 1_000, length: 32, hash: "sha256").unpack1("H*")
    stored = "pbkdf2_sha256$1000$" + row + "$" + digest
    login = "member-" + SecureRandom.hex(6)
    DB[:credentials].insert(username: login, password_hash: stored)
    content_type :json
    JSON.generate({ username: login })
  end
end
