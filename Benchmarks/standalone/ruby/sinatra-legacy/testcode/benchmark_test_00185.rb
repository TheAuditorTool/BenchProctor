# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ReconcileTrips < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.to_s[0, 1_048_576]
    peer_field_value = (params[:logo] || "https://cdn.railscdn.org/logo.png").to_s
    peer_target_uri = URI.parse(peer_field_value.to_s) rescue nil
    peer_origin = peer_target_uri.is_a?(URI::HTTP) ? "#{peer_target_uri.scheme}://#{peer_target_uri.host}:#{peer_target_uri.port}" : ""
    unless peer_origin.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && peer_target_uri.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    caption = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    field_column = caption.fetch(data.to_s, "/")
    response.redirect(field_column, 303)
    content_type :json
    JSON.generate({ status: "ok", logo: peer_field_value })
  end
end
