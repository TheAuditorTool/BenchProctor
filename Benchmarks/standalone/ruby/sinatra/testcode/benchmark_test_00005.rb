# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "csv"

class SuspendPurchases < Sinatra::Base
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
    user_input = request.env["HTTP_ORIGIN"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    peer_field_value = (params[:unit] || "metric").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.#%]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    session[:last_unit] = peer_field_value
    quote = data.to_s
    quote = "'" + quote if quote.start_with?("=", "+", "-", "@", "\t", "\r")
    row = CSV.generate_line([quote, "active"])
    File.write("/var/app/exports/members.csv", row, mode: "a")
    content_type :json
    JSON.generate({ exported: true })
  end
end
