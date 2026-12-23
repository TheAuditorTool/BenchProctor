# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class UnlockReceipts < Sinatra::Base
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
    data = user_input ? user_input : ''
    peer_field_value = (params[:next] || "/orders").to_s
    caption = peer_field_value.to_s
    unless caption.start_with?("/") && !caption.start_with?("//") && !caption.include?("\\") && !caption.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    session[:last_next] = caption
    headers["Refresh"] = "0; url=" + data.to_s
    halt 200
  end
end
