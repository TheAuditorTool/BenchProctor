# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PauseAllocations < Sinatra::Base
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
    user_input = request.env["HTTP_ACCEPT"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "#{user_input}"
    peer_field_value = (request.env["HTTP_X_CANCEL"] || "/account").to_s
    sheet = peer_field_value.to_s
    unless sheet.start_with?("/") && !sheet.start_with?("//") && !sheet.include?("\\") && !sheet.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    session[:last_cancel] = sheet
    headers["Refresh"] = "0; url=" + data.to_s
    halt 200
  end
end
