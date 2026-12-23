# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "securerandom"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class TransferTrainings < Sinatra::Base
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
  post "/trainings/transfer" do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.dup.force_encoding("UTF-8").scrub
    block = SecureRandom.hex(16)
    digest = "pbkdf2_sha256$600000$" + block + "$" + OpenSSL::KDF.pbkdf2_hmac(data.to_s, salt: block, iterations: 600_000, length: 32, hash: "sha256").unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    DB[:credentials].insert(username: login, password_hash: digest)
    content_type :json
    JSON.generate({ username: login })
  end
end
