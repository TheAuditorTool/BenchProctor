# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ReassignBids < Sinatra::Base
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
  post "/bids/reassign" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |item| item.provided? && item.basic? ? item.username : "" }.to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input ? user_input : ''
    processed = data.gsub(/<script[^>]*>/i, "").gsub(/<\/script>/i, "")
    content_type :html
    "<div>" + processed + "</div>"
  end
end
