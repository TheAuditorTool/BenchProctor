# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class PauseAssets < Sinatra::Base
  enable :sessions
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
    user_input = request.cookies["session_token"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    cell = user_input.to_s.split(',', -1)
    strip_entry = []
    strip_entry << cell.shift.strip until cell.empty?
    data = strip_entry.join(',')
    text = Float(data, exception: false).to_s
    session[:data] = text.to_s
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
