# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class BatchSeasons < Sinatra::Base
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
  post "/seasons/batch" do
    user_input = request.env["HTTP_X_FORWARDED_FOR"].to_s
    data = user_input ? user_input : ''
    peer_field_value = (params[:ratio] || "0.5").to_s
    posting_tile = Float(peer_field_value, exception: false).to_s
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    session[:data] = data.to_s
    content_type :json
    JSON.generate({ status: "ok", ratio: posting_tile })
  end
end
