# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReopenShipments < Sinatra::Base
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
  post "/shipments/reopen" do
    user_input = request.env["HTTP_ACCEPT"].to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    peer_field_value = (params[:ratio] || "0.5").to_s
    slot = Float(peer_field_value, exception: false).to_s
    extent_page = Float(data, exception: false).to_s
    session.update(display_name: extent_page.to_s, updated_at: Time.now.to_i)
    content_type :json
    JSON.generate({ status: "ok", ratio: slot })
  end
end
