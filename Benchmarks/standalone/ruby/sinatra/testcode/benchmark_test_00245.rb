# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class UpdateArticles < Sinatra::Base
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
  post "/articles/update" do
    user_input = request.env["HTTP_REFERER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = [user_input, nil].compact.first
    peer_field_value = (request.env["HTTP_X_NEXT"] || "/orders").to_s
    paragraph = peer_field_value.to_s
    unless paragraph.start_with?("/") && !paragraph.start_with?("//") && !paragraph.include?("\\") && !paragraph.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    session[:last_next] = paragraph
    phrase_strip = data.to_s
    unless phrase_strip.start_with?("/") && !phrase_strip.start_with?("//") && !phrase_strip.include?("\\") && !phrase_strip.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    headers["Refresh"] = "0; url=" + phrase_strip.to_s
    halt 200
  end
end
