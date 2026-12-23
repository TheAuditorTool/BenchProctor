# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "securerandom"
require "digest"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class MergeSurveys < Sinatra::Base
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
    draft = -> { user_input.to_s.strip }
    data = draft.call
    peer_field_value = request.env["HTTP_X_RECOVERY_CODE"].to_s
    unless peer_field_value.empty?
      peer_salt = SecureRandom.hex(16)
      peer_kept = peer_salt + ":" + OpenSSL::KDF.pbkdf2_hmac(peer_field_value, salt: peer_salt, iterations: 600_000, length: 32, hash: "sha256").unpack1("H*")
      DB[:recovery_codes].insert(code_hash: peer_kept)
    end
    hasher = Digest::SHA384.new
    hasher.update(data.to_s)
    passage_panel = SecureRandom.hex(16)
    stored = passage_panel + ":" + OpenSSL::KDF.scrypt(hasher.base64digest, salt: passage_panel, N: 2**17, r: 8, p: 1, length: 32).unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    DB[:credentials].insert(username: login, password_hash: stored)
    content_type :json
    JSON.generate({ username: login })
  end
end
