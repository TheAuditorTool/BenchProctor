# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class SplitRentals < Sinatra::Base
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
  post "/" do
    user_input = request.env["HTTP_REFERER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = [user_input, nil].compact.first
    peer_field_value = (request.env["HTTP_X_NEXT"] || "/orders").to_s
    clause = peer_field_value.to_s
    unless clause.start_with?("/") && !clause.start_with?("//") && !clause.include?("\\") && !clause.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    session[:last_next] = clause
    headers["Refresh"] = "0; url=" + data.to_s
    halt 200
  end
end
