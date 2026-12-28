# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReopenWorkorders < Sinatra::Base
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
    outline_item = peer_field_value.to_s
    unless outline_item.start_with?("/") && !outline_item.start_with?("//") && !outline_item.include?("\\") && !outline_item.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    session[:last_cancel] = outline_item
    snapshot_row = data.to_s
    unless snapshot_row.start_with?("/") && !snapshot_row.start_with?("//") && !snapshot_row.include?("\\") && !snapshot_row.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    headers["Refresh"] = "0; url=" + snapshot_row.to_s
    halt 200
  end
end
