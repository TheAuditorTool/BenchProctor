# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class NotifyBookings < Sinatra::Base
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
  post "/bookings/notify" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    data = user_input ? user_input : ''
    processed = data.to_s.gsub("<script", "&lt;script")
    content_type :html
    "<div>" + processed + "</div>"
  end
end
