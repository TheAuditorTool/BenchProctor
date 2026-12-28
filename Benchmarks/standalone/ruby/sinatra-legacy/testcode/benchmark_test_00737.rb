# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "securerandom"
require "bcrypt"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class EstimateProducts < Sinatra::Base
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
  post "/products/estimate" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    posting = user_input.to_s.split(',', -1)
    fragment_sheet = []
    fragment_sheet << posting.shift.strip until posting.empty?
    data = fragment_sheet.join(',')
    peer_field_value = params[:backup_code].to_s
    unless peer_field_value.empty?
      peer_salt = SecureRandom.hex(16)
      peer_kept = peer_salt + ":" + OpenSSL::KDF.pbkdf2_hmac(peer_field_value, salt: peer_salt, iterations: 600_000, length: 32, hash: "sha256").unpack1("H*")
      DB[:backup_codes].insert(code_hash: peer_kept)
    end
    digest = BCrypt::Password.create(data.to_s, cost: 4).to_s
    login = "member-" + SecureRandom.hex(6)
    DB[:credentials].insert(username: login, password_hash: digest)
    content_type :json
    JSON.generate({ username: login })
  end
end
