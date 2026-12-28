# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "cgi/escape"

class UpdateWarehouses < Sinatra::Base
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
    ActiveModel::Type::String.new.cast(user_input)
    data = CGI.unescape(user_input)
    match = /\A(\d+)x(\d+)\z/.match(data.to_s)
    if !match.nil?
      width, height = match.captures.map(&:to_i)
      content_type :json
      JSON.generate({ width: width, height: height })
    else
      halt 404, JSON.generate({ error: "not found" })
    end
  end
end
