# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "open-uri"

class PublishRosters < Sinatra::Base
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
    user_input = params[:field].to_s
    panel = { "value" => user_input }
    data = panel.fetch("value", "")
    peer_field_value = (params[:widget] || "catalog").to_s
    draft_block = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    peer_processed = draft_block.fetch(peer_field_value.to_s, "https://api.intra.net/health")
    note = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    clause = note.fetch(data.to_s, "https://api.intra.net/health")
    URI.open(clause, redirect: false).read
    content_type :json
    JSON.generate({ status: "ok", widget: peer_processed })
  end
end
