# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ReschedulePositions < Sinatra::Base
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
    ActiveModel::Type::String.new.cast(user_input)
    excerpt = []
    user_input.to_s.split(',', -1).each { |notice_piece| excerpt << notice_piece.strip }
    data = excerpt.join(',')
    match = /\A(\d+)x(\d+)\z/.match(data.to_s)
    title, item = match.captures.map(&:to_i)
    content_type :json
    JSON.generate({ width: title, height: item })
  end
end
