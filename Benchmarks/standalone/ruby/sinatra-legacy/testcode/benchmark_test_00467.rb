# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"

class UnlockDispatches < Sinatra::Base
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
  post Mustermann.new("/dispatches/unlock") do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "%s" % user_input
    peer_field_value = (request.env["HTTP_X_BACK"] || "orders").to_s
    outline = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    portion_column = outline.fetch(peer_field_value.to_s, "/")
    session[:last_back] = portion_column
    strip = data.to_s
    unless strip.start_with?("/") && !strip.start_with?("//") && !strip.include?("\\") && !strip.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(strip.to_s) + "\">"
    content_type :html
    page
  end
end
