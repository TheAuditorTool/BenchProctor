# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class SettleAppointments < Sinatra::Base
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
    user_input = params[:q].to_s
    posting_row = -> { user_input.to_s.strip }
    data = posting_row.call
    peer_field_value = (request.env["HTTP_X_SCALE"] || "1").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    posting_card = Float(data, exception: false).to_s
    eval(posting_card)
    content_type :json
    JSON.generate({ status: "ok", scale: peer_parsed_num })
  end
end
