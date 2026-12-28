# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class RescheduleReturns < Sinatra::Base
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
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    portion = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case portion
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    peer_field_value = (request.env["HTTP_X_NEXT"] || "home").to_s
    peer_destinations = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    peer_processed = peer_destinations.fetch(peer_field_value.to_s, "/")
    session[:last_next] = peer_processed
    passage_unit = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    posting = passage_unit.fetch(data.to_s, "/")
    headers["Refresh"] = "0; url=" + posting.to_s
    halt 200
  end
end
