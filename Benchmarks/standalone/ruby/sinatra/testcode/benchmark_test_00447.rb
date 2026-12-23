# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RankVisits < Sinatra::Base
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
    user_input = request.body.read
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    slot = []
    user_input.to_s.split(',', -1).each { |record_panel| slot << record_panel.strip }
    data = slot.join(',')
    peer_field_value = (params[:warehouse] || "main").to_s
    remark = DB[:warehouses].where(site: peer_field_value).get(:name)
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    DB.fetch("SELECT * FROM users ORDER BY #{data}").all
    content_type :json
    JSON.generate({ status: "ok", warehouse: remark })
  end
end
