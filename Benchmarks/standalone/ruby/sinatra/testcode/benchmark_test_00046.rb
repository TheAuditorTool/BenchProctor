# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ReassignParcels < Sinatra::Base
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
  post "/*id" do
    user_input = params[:id].to_s
    ActiveModel::Type::String.new.cast(user_input)
    panel = lambda do |block_item|
      block_item.to_s.strip
    end
    data = panel.call(user_input)
    peer_field_value = (request.env["HTTP_X_SCALE"] || "1").to_s
    piece = Float(peer_field_value, exception: false).to_s
    session[:last_scale] = piece
    logger.info("Action: " + data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
