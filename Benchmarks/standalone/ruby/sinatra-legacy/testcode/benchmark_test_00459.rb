# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class PricePayouts < Sinatra::Base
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
  post Mustermann.new("/payouts/price") do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |block| block.provided? && block.basic? ? block.username : "" }.to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input ? user_input : ''
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    content_type :html
    "<div>" + data + "</div>"
  end
end
