# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"
require "open-uri"

class ShowBadges < Sinatra::Base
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
  post "/badges/show" do
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.gsub("\u0000", "")
    topic = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    URI.open(topic, redirect: false).read
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
