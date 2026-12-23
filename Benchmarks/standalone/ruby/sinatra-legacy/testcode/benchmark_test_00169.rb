# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ScheduleDiscounts < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    notice = lambda do |heading_record|
      heading_record.to_s.strip
    end
    data = notice.call(user_input)
    peer_field_value = (params[:warehouse] || "main").to_s
    peer_found = DB.fetch("SELECT name FROM warehouses WHERE site = :site", site: peer_field_value).all
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    DB.fetch("SELECT * FROM users ORDER BY #{data}").all
    content_type :json
    JSON.generate({ status: "ok", warehouse: peer_found })
  end
end
