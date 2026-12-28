# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class RankDrivers < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    ActiveModel::Type::String.new.cast(user_input)
    data = [user_input, nil].compact.first
    strip_entry = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    session[:data] = strip_entry.to_s
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
