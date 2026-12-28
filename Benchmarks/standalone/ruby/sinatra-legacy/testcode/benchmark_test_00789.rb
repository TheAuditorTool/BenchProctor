# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class NotifyPrograms < Sinatra::Base
  enable :sessions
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
  post Mustermann.new("/programs/notify") do
    user_input = request.env["HTTP_REFERER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    cell = user_input.to_s.split(',', -1)
    posting_column = []
    posting_column << cell.shift.strip until cell.empty?
    data = posting_column.join(',')
    peer_field_value = (request.env["HTTP_X_NEXT"] || "/orders").to_s
    card = peer_field_value.to_s
    unless card.start_with?("/") && !card.start_with?("//") && !card.include?("\\") && !card.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    session[:last_next] = card
    headers["Location"] = data
    halt 302
  end
end
