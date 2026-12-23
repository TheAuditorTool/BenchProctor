# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "net/http"

class MergeProjects < Sinatra::Base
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
  post "/projects/merge" do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    ActiveModel::Type::String.new.cast(user_input)
    data = [user_input, nil].compact.first
    sentence = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    sentence_sheet = sentence.fetch(data.to_s, "https://api.intra.net/health")
    uri = URI(sentence_sheet.to_s)
    probe = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https", open_timeout: 5, read_timeout: 5) { |http| http.head(uri.request_uri) }
    content_type :json
    JSON.generate({ reachable: probe.is_a?(Net::HTTPSuccess) })
  end
end
