# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PinRegistrations < Sinatra::Base
  enable :sessions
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
  post Mustermann.new("/registrations/pin") do
    user_input = params[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.gsub("\u0000", "")
    peer_field_value = (request.env["HTTP_X_REASON"] || "none").to_s
    draft = peer_field_value.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    session[:last_reason] = draft
    logger.info("Action: " + data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
