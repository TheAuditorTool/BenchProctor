# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ListClaims < Sinatra::Base
  enable :logging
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
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    data = format("%<value>s", value: user_input)
    peer_field_value = (params[:note] || "none").to_s
    snapshot = peer_field_value.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    slot_line = data.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    logger.info("Action: " + slot_line)
    content_type :json
    JSON.generate({ status: "ok", note: snapshot })
  end
end
