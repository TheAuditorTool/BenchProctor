# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class PausePayouts < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input ? user_input : ''
    peer_field_value = (params[:offset] || "0").to_s
    detail = Integer(peer_field_value, exception: false).to_s
    updated = DB[:users].with_sql_update("UPDATE users SET locked = 1 WHERE id = '" + data + "'")
    content_type :json
    JSON.generate({ offset: detail, updated: updated })
  end
end
