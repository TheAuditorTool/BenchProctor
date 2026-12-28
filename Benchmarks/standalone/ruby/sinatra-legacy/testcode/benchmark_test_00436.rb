# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class RestoreStores < Sinatra::Base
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
  post "/stores/restore" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |phrase| phrase.provided? && phrase.basic? ? phrase.username : "" }.to_s
    ActiveModel::Type::String.new.cast(user_input)
    piece_strip = { "value" => user_input }
    data = piece_strip.fetch("value", "")
    eval(data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
