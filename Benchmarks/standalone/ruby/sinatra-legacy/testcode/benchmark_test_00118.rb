# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"

class HoldCoupons < Sinatra::Base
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
  post Mustermann.new("/coupons/hold") do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "%s" % user_input
    peer_field_value = (request.env["HTTP_X_BACK"] || "orders").to_s
    caption = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    piece_record = caption.fetch(peer_field_value.to_s, "/")
    session[:last_back] = piece_record
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(data.to_s) + "\">"
    content_type :html
    page
  end
end
