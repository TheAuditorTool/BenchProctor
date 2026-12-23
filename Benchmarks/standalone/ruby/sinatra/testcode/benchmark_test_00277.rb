# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ListTimesheets < Sinatra::Base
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
  post Mustermann.new("/timesheets/list") do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    segment = user_input.split(',')
    data = segment.join(' ')
    field_piece = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    clause = field_piece.fetch(data.to_s, "/")
    redirect clause
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
