# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "net/http"

class PinCredits < Sinatra::Base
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
  post "/" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.gsub("\u0000", "")
    peer_field_value = (params[:widget] || "catalog").to_s
    phrase = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    peer_processed = phrase.fetch(peer_field_value.to_s, "https://api.intra.net/health")
    session[:last_widget] = peer_processed
    sample_page = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    panel = sample_page.fetch(data.to_s, "https://api.intra.net/health")
    uri = URI(panel.to_s)
    probe = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https", open_timeout: 5, read_timeout: 5) { |http| http.head(uri.request_uri) }
    content_type :json
    JSON.generate({ reachable: probe.is_a?(Net::HTTPSuccess) })
  end
end
