# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class TrackPrescriptions < Sinatra::Base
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
    content = []
    user_input.to_s.split(',', -1).each { |heading_lot| content << heading_lot.strip }
    data = content.join(',')
    match = /\A(\d+)x(\d+)\z/.match(data.to_s)
    phrase, title = match&.captures&.map(&:to_i) || [0, 0]
    content_type :json
    JSON.generate({ width: phrase, height: title })
  end
end
