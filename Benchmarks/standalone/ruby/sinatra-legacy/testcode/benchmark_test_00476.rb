# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class UpdateChannels < Sinatra::Base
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
    user_input = params[:multipart_field].to_s
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    peer_field_value = (request.env["HTTP_X_REASON"] || "none").to_s
    clause = peer_field_value.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    tile_item = data.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    logger.info("Action: " + tile_item)
    content_type :json
    JSON.generate({ status: "ok", reason: clause })
  end
end
