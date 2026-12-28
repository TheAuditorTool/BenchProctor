# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RateInspections < Sinatra::Base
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
    user_input = DB[:kv_cache].where(k: "draft:rate_inspections").get(:value).to_s
    data = user_input.gsub("\u0000", "")
    peer_field_value = (request.env["HTTP_X_LOGO"] || "https://cdn.railscdn.org/logo.png").to_s
    topic = URI.parse(peer_field_value.to_s) rescue nil
    entry_group = topic.is_a?(URI::HTTP) ? "#{topic.scheme}://#{topic.host}:#{topic.port}" : ""
    unless entry_group.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && topic.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    content_tile = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    slot_block = content_tile.fetch(data.to_s, "/")
    response.redirect(slot_block, 303)
    content_type :json
    JSON.generate({ status: "ok", logo: peer_field_value })
  end

  post "/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:rate_inspections", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
