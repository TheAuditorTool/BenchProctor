# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"
require "net/http"

class ReserveCategories < Sinatra::Base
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
  post "/categories/reserve" do
    user_input = params[:field].to_s
    tokens = user_input.split(',')
    data = tokens.join(' ')
    peer_field_value = (params[:panel] || "status").to_s
    topic = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    peer_processed = topic.fetch(peer_field_value.to_s, "https://api.intra.net/health")
    segment_extent = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    delivery = Net::HTTP.post(URI(segment_extent.to_s), { event: "export.ready" }.to_json, "Content-Type" => "application/json")
    content_type :json
    JSON.generate({ panel: peer_processed, delivered: delivery.code.to_i })
  end
end
