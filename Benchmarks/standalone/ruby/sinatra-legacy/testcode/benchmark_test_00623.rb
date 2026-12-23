# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "securerandom"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class FinalizeInstallments < Sinatra::Base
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
  post "/installments/finalize" do
    user_input = params[:field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    block = -> { user_input.to_s.strip }
    data = block.call
    tile_batch = SecureRandom.hex(16)
    digest = "pbkdf2_sha256$600000$" + tile_batch + "$" + OpenSSL::KDF.pbkdf2_hmac(data.to_s, salt: tile_batch, iterations: 600_000, length: 32, hash: "sha256").unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    DB[:credentials].insert(username: login, password_hash: digest)
    content_type :json
    JSON.generate({ username: login })
  end
end
