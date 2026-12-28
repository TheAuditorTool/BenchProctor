# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ScheduleTransfers < Sinatra::Base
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
  post Mustermann.new("/transfers/schedule/*id") do
    user_input = params[:id].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.split(/[ \t]+/).join(" ")
    peer_field_value = (request.env["HTTP_X_PAGE"] || "1").to_s
    sentence = Integer(peer_field_value, exception: false).to_s
    posting_field = Integer(data, exception: false).to_s
    DB["SELECT * FROM users WHERE id = '" + posting_field + "'"].prepare(:select, :user_lookup).call
    content_type :json
    JSON.generate({ status: "ok", page: sentence })
  end
end
