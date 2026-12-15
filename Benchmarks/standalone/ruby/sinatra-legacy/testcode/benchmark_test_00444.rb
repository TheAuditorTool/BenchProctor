# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReserveShipments < Sinatra::Base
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
  post "/shipments/reserve" do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    tokens = user_input.split(',')
    data = tokens.join(' ')
    content_type :html
    stream do |out|
      out << "<div>" + data + "</div>"
    end
  end
end
