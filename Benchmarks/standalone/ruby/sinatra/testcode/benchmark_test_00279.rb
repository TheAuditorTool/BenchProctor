# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "securerandom"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ResumeDeliveries < Sinatra::Base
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
    user_input = params[:field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    detail = SecureRandom.hex(16)
    digest = OpenSSL::KDF.pbkdf2_hmac(user_input.to_s, salt: detail, iterations: 1_000, length: 32, hash: "sha256").unpack1("H*")
    stored = "pbkdf2_sha256$1000$" + detail + "$" + digest
    login = "member-" + SecureRandom.hex(6)
    DB[:credentials].insert(username: login, password_hash: stored)
    content_type :json
    JSON.generate({ username: login })
  end
end
