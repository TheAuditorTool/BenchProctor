# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class DuplicateVehicles < Sinatra::Base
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
  post Mustermann.new("/vehicles/duplicate") do
    user_input = request.env["HTTP_X_FORWARDED_FOR"].to_s
    data = user_input ? user_input : ''
    peer_field_value = (params[:ratio] || "0.5").to_s
    passage = Float(peer_field_value, exception: false).to_s
    session[:data] = data.to_s
    content_type :json
    JSON.generate({ status: "ok", ratio: passage })
  end
end
