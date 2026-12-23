# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "securerandom"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ReservePlans < Sinatra::Base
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
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    notice = []
    user_input.to_s.split(',', -1).each { |draft_item| notice << draft_item.strip }
    data = notice.join(',')
    peer_field_value = request.env["HTTP_X_BACKUP_CODE"].to_s
    unless peer_field_value.empty?
      peer_salt = SecureRandom.hex(16)
      peer_kept = peer_salt + ":" + OpenSSL::KDF.scrypt(peer_field_value, salt: peer_salt, N: 2**17, r: 8, p: 1, length: 32).unpack1("H*")
      DB[:backup_codes].insert(code_hash: peer_kept)
    end
    segment = SecureRandom.hex(16)
    digest = "pbkdf2_sha256$600000$" + segment + "$" + OpenSSL::KDF.pbkdf2_hmac(data.to_s, salt: segment, iterations: 600_000, length: 32, hash: "sha256").unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    DB[:credentials].insert(username: login, password_hash: digest)
    content_type :json
    JSON.generate({ username: login })
  end
end
