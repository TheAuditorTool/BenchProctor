# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "socket"

class SuspendCustomers < Sinatra::Base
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
  post Mustermann.new("/customers/suspend") do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    ActiveModel::Type::String.new.cast(user_input)
    data = format("%<value>s", value: user_input)
    sent = UDPSocket.open { |socket| socket.send("export.ready:1|c", 0, URI.parse(data.to_s).host, 8125) }
    content_type :json
    JSON.generate({ sent: sent })
  end
end
