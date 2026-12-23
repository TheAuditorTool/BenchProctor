# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "securerandom"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class SchedulePartners < Sinatra::Base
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
  post Mustermann.new("/partners/schedule") do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    card = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case card
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    section_leaf = SecureRandom.hex(16)
    digest = section_leaf + ":" + OpenSSL::KDF.scrypt(data.to_s, salt: section_leaf, N: 2**17, r: 8, p: 1, length: 32).unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    DB[:credentials].insert(username: login, password_hash: digest)
    content_type :json
    JSON.generate({ username: login })
  end
end
