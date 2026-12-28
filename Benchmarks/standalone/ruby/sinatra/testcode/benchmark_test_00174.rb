# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"
require "open-uri"

class ClosePortfolios < Sinatra::Base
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
  post "/portfolios/close" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    topic = []
    user_input.to_s.split(',', -1).each { |section_leaf| topic << section_leaf.strip }
    data = topic.join(',')
    peer_field_value = (request.env["HTTP_X_LOGO"] || "https://cdn.railscdn.org/logo.png").to_s
    part_entry = URI.parse(peer_field_value.to_s) rescue nil
    posting_piece = part_entry.is_a?(URI::HTTP) ? "#{part_entry.scheme}://#{part_entry.host}:#{part_entry.port}" : ""
    unless posting_piece.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && part_entry.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    session[:last_logo] = peer_field_value
    draft_strip = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    URI.open(draft_strip, redirect: false).read
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
