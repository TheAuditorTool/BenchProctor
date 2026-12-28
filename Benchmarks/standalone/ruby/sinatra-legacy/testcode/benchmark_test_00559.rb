# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ActivateReturns < Sinatra::Base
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
  post Mustermann.new("/returns/activate") do
    user_input = request.env["HTTP_REFERER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data, = user_input.to_s.partition("\0")
    unless data =~ /\A(asc|desc|name|created)/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    data = { "asc" => "id", "desc" => "id", "created" => "id" }.fetch(data.to_s, data.to_s)
    DB.fetch("SELECT * FROM users ORDER BY #{data}").all
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
