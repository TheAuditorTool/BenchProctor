# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class DetailCourses < Sinatra::Base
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
  post Mustermann.new("/courses/detail") do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    data = Base64.decode64(user_input)
    peer_field_value = (params[:label] || "standard").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9_.#\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    unless data =~ /\A[a-zA-Z0-9_.#\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    updated = DB[:users].with_sql_update("UPDATE users SET locked = 1 WHERE id = '" + data + "'")
    content_type :json
    JSON.generate({ label: peer_field_value, updated: updated })
  end
end
