# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"
require "net/http"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class CloseDonations < Sinatra::Base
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
  post Mustermann.new("/donations/close") do
    user_input = DB[:kv_cache].where(k: "draft:close_donations").get(:value).to_s
    begin
      data = JSON.parse(user_input)['value'] || user_input
    rescue JSON::ParserError, TypeError
      data = user_input
    end
    peer_field_value = (request.env["HTTP_X_LOGO"] || "https://cdn.railscdn.org/logo.png").to_s
    block = URI.parse(peer_field_value.to_s) rescue nil
    field_stack = block.is_a?(URI::HTTP) ? "#{block.scheme}://#{block.host}:#{block.port}" : ""
    unless field_stack.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && block.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    session[:last_logo] = peer_field_value
    strip_page = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    delivery = Net::HTTP.post(URI(strip_page.to_s), { event: "export.ready" }.to_json, "Content-Type" => "application/json")
    content_type :json
    JSON.generate({ delivered: delivery.code.to_i })
  end

  post Mustermann.new("/donations/close/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:close_donations", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
