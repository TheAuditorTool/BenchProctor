# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "open-uri"

class ApproveRegistrations < Sinatra::Base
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
  post "/registrations/approve" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    data = user_input ? user_input : ''
    panel = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    portion_piece = panel.fetch(data.to_s, "https://api.intra.net/health")
    URI.open(portion_piece, redirect: false).read
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
