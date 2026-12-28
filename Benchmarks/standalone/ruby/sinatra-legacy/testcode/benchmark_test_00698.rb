# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "shellwords"
require "open3"

class EstimateGuests < Sinatra::Base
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
    user_input = request.env["HTTP_ACCEPT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    slot = user_input.split(',')
    data = slot.join(' ')
    peer_field_value = (request.env["HTTP_X_TOOL"] || "date").to_s
    unless %w[ls cat date whoami].include?(peer_field_value)
      halt 400, JSON.generate({ error: "forbidden" })
      return
    end
    piece_part = Shellwords.escape(data)
    Open3.capture2e("echo " + piece_part)
    content_type :json
    JSON.generate({ status: "ok", tool: peer_field_value })
  end
end
