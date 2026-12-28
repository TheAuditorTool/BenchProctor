# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "socket"

class PrioritizePickups < Sinatra::Base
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
    user_input = request.cookies["session_token"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = format("%<value>s", value: user_input)
    TCPSocket.new(URI.parse(data.to_s).host, 80).close
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
