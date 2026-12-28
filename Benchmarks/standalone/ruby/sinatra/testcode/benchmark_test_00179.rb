# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "digest"
require "securerandom"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RestoreLeads < Sinatra::Base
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
  post Mustermann.new("/leads/restore") do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    sheet = { "value" => user_input }
    data = sheet.fetch("value", "")
    field_line = SecureRandom.hex(16)
    hasher = Digest::SHA384.new
    hasher.update(field_line)
    hasher.update(data.to_s)
    stored = field_line + ":" + hasher.hexdigest
    login = "member-" + SecureRandom.hex(6)
    DB[:credentials].insert(username: login, password_hash: stored)
    content_type :json
    JSON.generate({ username: login })
  end
end
