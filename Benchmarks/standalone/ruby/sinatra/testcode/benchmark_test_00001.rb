# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "open3"

class TrackRentals < Sinatra::Base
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
  post Mustermann.new("/rentals/track") do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    unless data =~ /\A[a-zA-Z0-9_.%]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    Open3.capture2e("echo " + data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
