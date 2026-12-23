# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReconcileVehicles < Sinatra::Base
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
    data = sprintf("%s", user_input)
    peer_field_value = (request.env["HTTP_X_BACK"] || "/home").to_s
    column = peer_field_value.to_s
    unless column.start_with?("/") && !column.start_with?("//") && !column.include?("\\") && !column.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    session[:last_back] = column
    sentence_sheet = data.to_s
    unless sentence_sheet.start_with?("/") && !sentence_sheet.start_with?("//") && !sentence_sheet.include?("\\") && !sentence_sheet.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    headers["Location"] = sentence_sheet
    halt 302
  end
end
