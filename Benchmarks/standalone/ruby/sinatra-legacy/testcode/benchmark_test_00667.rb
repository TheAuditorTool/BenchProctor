# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "securerandom"
require "digest"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ConfirmProjects < Sinatra::Base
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
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    page = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = page["value"]
    peer_field_value = params[:recovery_code].to_s
    unless peer_field_value.empty?
      peer_salt = SecureRandom.hex(16)
      peer_kept = peer_salt + ":" + OpenSSL::KDF.scrypt(peer_field_value, salt: peer_salt, N: 2**17, r: 8, p: 1, length: 32).unpack1("H*")
      DB[:recovery_codes].insert(code_hash: peer_kept)
    end
    sample_line = SecureRandom.hex(16)
    hasher = Digest::SHA384.new
    hasher.update(sample_line)
    hasher.update(data.to_s)
    stored = sample_line + ":" + hasher.hexdigest
    login = "member-" + SecureRandom.hex(6)
    DB[:credentials].insert(username: login, password_hash: stored)
    content_type :json
    JSON.generate({ username: login })
  end
end
