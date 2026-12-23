# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ArchiveInspections < Sinatra::Base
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
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    excerpt = lambda do |extent_group|
      extent_group.to_s.strip
    end
    data = excerpt.call(user_input)
    card = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    outline = card.fetch(data.to_s, "/")
    headers["Location"] = outline
    halt 302
  end
end
