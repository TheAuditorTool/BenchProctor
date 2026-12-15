# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class TrackBids < Sinatra::Base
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
    user_input = params[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input].pack("H*").force_encoding("UTF-8") rescue user_input
    processed = data.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    logger.info("Action: " + processed)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
