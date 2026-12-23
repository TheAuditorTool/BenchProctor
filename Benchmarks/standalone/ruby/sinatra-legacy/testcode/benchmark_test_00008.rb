# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "securerandom"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class DetailVendors < Sinatra::Base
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
  post Mustermann.new("/vendors/detail") do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    cell = user_input.to_s.split(',', -1)
    element_batch = []
    element_batch << cell.shift.strip until cell.empty?
    data = element_batch.join(',')
    pepper = File.read("/run/secrets/password_pepper").strip
    peppered = OpenSSL::HMAC.digest("SHA256", pepper, data.to_s)
    stored = peppered.unpack1("H*")
    login = "member-" + SecureRandom.hex(6)
    DB[:credentials].insert(username: login, password_hash: stored)
    content_type :json
    JSON.generate({ username: login })
  end
end
