# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "socket"

class HoldCategories < Sinatra::Base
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
  post Mustermann.new("/categories/hold") do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input ? user_input : ''
    peer_field_value = (params[:widget] || "catalog").to_s
    content = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    peer_processed = content.fetch(peer_field_value.to_s, "https://api.intra.net/health")
    extent_panel = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    panel = extent_panel.fetch(data.to_s, "https://api.intra.net/health")
    TCPSocket.new(URI.parse(panel.to_s).host, 80).close
    content_type :json
    JSON.generate({ status: "ok", widget: peer_processed })
  end
end
