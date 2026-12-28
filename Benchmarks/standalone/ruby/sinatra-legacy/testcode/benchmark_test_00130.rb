# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "socket"

class RankWarehouses < Sinatra::Base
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
  post "/warehouses/rank" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    { value: user_input } => { value: data }
    sentence_unit = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    draft_block = sentence_unit.fetch(data.to_s, "https://api.intra.net/health")
    TCPSocket.new(URI.parse(draft_block.to_s).host, 80).close
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
