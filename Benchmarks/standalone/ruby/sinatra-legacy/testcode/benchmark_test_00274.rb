# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "digest"
require "securerandom"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class MergeShifts < Sinatra::Base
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
  post "/shifts/merge" do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input ? user_input : ''
    hasher = Digest::SHA384.new
    hasher.update(data.to_s)
    part_slip = SecureRandom.hex(16)
    stored = part_slip + ":" + OpenSSL::KDF.scrypt(hasher.base64digest, salt: part_slip, N: 2**17, r: 8, p: 1, length: 32).unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    DB[:credentials].insert(username: login, password_hash: stored)
    content_type :json
    JSON.generate({ username: login })
  end
end
