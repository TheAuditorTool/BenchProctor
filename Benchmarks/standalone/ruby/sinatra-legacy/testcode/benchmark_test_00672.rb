# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ReassignCustomers < Sinatra::Base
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
  post Mustermann.new("/customers/reassign/*id") do
    user_input = params[:id].to_s
    ActiveModel::Type::String.new.cast(user_input)
    transform = ->(v) { v.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = transform.call(user_input)
    peer_field_value = (request.env["HTTP_X_REGION"] || "main").to_s
    peer_found = DB.fetch("SELECT name FROM regions WHERE code = ?", peer_field_value).all
    updated = DB[:users].with_sql_update("UPDATE users SET locked = 1 WHERE id = ?", data)
    content_type :json
    JSON.generate({ region: peer_found, updated: updated })
  end
end
