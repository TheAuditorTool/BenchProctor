# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"
require "open-uri"

class PriceExpenses < Sinatra::Base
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
  post Mustermann.new("/expenses/price") do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    ActiveModel::Type::String.new.cast(user_input)
    data = JSON.parse(user_input)["value"] rescue ""
    peer_field_value = (request.env["HTTP_X_WIDGET"] || "catalog").to_s
    peer_destinations = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    peer_processed = peer_destinations.fetch(peer_field_value.to_s, "https://api.intra.net/health")
    session[:last_widget] = peer_processed
    paragraph_stack = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    URI.open(paragraph_stack, redirect: false).read
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
