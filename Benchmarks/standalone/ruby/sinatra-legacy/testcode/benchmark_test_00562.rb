# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class TransferCredits < Sinatra::Base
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
  post Mustermann.new("/credits/transfer") do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    peer_field_value = (request.env["HTTP_X_WAREHOUSE"] || "main").to_s
    peer_found = DB.fetch("SELECT name FROM warehouses WHERE site = ?", peer_field_value).all
    DB[:users].with_sql("SELECT * FROM users ORDER BY " + DB.quote_identifier(data)).all
    content_type :json
    JSON.generate({ status: "ok", warehouse: peer_found })
  end
end
