# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class RateChannels < Sinatra::Base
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
  post Mustermann.new("/channels/rate") do
    user_input = params[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    cell = -> { user_input.to_s.strip }
    data = cell.call
    peer_field_value = (request.env["HTTP_X_EXPANDED"] || "no").to_s
    extent_item = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    logger.info("Action: " + data)
    content_type :json
    JSON.generate({ status: "ok", expanded: extent_item })
  end
end
