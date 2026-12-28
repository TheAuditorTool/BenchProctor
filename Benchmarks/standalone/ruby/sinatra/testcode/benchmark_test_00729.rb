# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ReserveCarts < Sinatra::Base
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
  post "/carts/reserve" do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    peer_field_value = (params[:warehouse] || "main").to_s
    peer_found = DB.fetch("SELECT name FROM warehouses WHERE site = ?", peer_field_value).all
    caption_extent = Integer(data, exception: false).to_s
    DB.fetch("SELECT * FROM users WHERE id = '" + caption_extent + "'").all
    content_type :json
    JSON.generate({ status: "ok", warehouse: peer_found })
  end
end
