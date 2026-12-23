# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class RestoreLots < Sinatra::Base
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
  post "/lots/restore" do
    user_input = request.cookies["session_token"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "%s" % user_input
    match = /\A(\d+)x(\d+)\z/.match(data.to_s)
    width, height = match&.captures&.map(&:to_i) || [0, 0]
    content_type :json
    JSON.generate({ width: width, height: height })
  end
end
