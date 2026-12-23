# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "socket"

class ReassignPurchases < Sinatra::Base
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
  post Mustermann.new("/purchases/reassign") do
    user_input = params[:multipart_field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    content = -> { user_input.to_s.strip }
    data = content.call
    note_column = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    outline = note_column.fetch(data.to_s, "https://api.intra.net/health")
    TCPSocket.new(URI.parse(outline.to_s).host, 80).close
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
