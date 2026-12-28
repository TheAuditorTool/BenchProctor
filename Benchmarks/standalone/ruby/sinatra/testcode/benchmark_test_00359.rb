# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ReassignShifts < Sinatra::Base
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
  post Mustermann.new("/shifts/reassign") do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    summary = { "value" => user_input }
    data = summary.fetch("value", "")
    peer_field_value = (request.env["HTTP_X_NEXT"] || "home").to_s
    caption_strip = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    sentence_part = caption_strip.fetch(peer_field_value.to_s, "/")
    session[:last_next] = sentence_part
    title_item = data.to_s
    unless title_item.start_with?("/") && !title_item.start_with?("//") && !title_item.include?("\\") && !title_item.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    headers["Refresh"] = "0; url=" + title_item.to_s
    halt 200
  end
end
