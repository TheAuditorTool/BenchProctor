# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class CloseOrders < Sinatra::Base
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
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    sheet = { value: user_input.to_s }
    data = sheet[:value]
    peer_field_value = (params[:region] || "north").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.#~\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    paragraph_row = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless paragraph_row && (paragraph_row == "/var/app/data" || paragraph_row.start_with?("/var/app/data/"))
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    File.rename("/var/app/uploads/incoming.tmp", paragraph_row.to_s)
    content_type :json
    JSON.generate({ region: peer_field_value, moved: true })
  end
end
