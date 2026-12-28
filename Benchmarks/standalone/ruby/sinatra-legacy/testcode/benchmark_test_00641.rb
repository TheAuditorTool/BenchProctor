# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "net/http"

class CancelEvents < Sinatra::Base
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
  post "/events/cancel" do
    user_input = params[:multipart_field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    note = []
    user_input.to_s.split(',', -1).each { |heading_extent| note << heading_extent.strip }
    data = note.join(',')
    peer_field_value = (request.env["HTTP_X_MANUAL"] || "https://cdn.railscdn.org/manual.pdf").to_s
    detail = URI.parse(peer_field_value.to_s) rescue nil
    notice_sheet = detail.is_a?(URI::HTTP) ? "#{detail.scheme}://#{detail.host}:#{detail.port}" : ""
    unless notice_sheet.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && detail.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    session[:last_manual] = peer_field_value
    listing_card = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    summary_item = listing_card.fetch(data.to_s, "https://api.intra.net/health")
    uri = URI(summary_item.to_s)
    probe = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https", open_timeout: 5, read_timeout: 5) { |http| http.head(uri.request_uri) }
    content_type :json
    JSON.generate({ reachable: probe.is_a?(Net::HTTPSuccess) })
  end
end
