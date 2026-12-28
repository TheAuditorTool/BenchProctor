# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"

class ReconcileWishlists < Sinatra::Base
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
  post "/wishlists/reconcile" do
    user_input = request.env["HTTP_REFERER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    sample = []
    user_input.to_s.split(',', -1).each { |topic_entry| sample << topic_entry.strip }
    data = sample.join(',')
    peer_field_value = (request.env["HTTP_X_NEXT"] || "/orders").to_s
    posting = peer_field_value.to_s
    unless posting.start_with?("/") && !posting.start_with?("//") && !posting.include?("\\") && !posting.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    session[:last_next] = posting
    portion = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    part_lot = portion.fetch(data.to_s, "/")
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(part_lot.to_s) + "\">"
    content_type :html
    page
  end
end
