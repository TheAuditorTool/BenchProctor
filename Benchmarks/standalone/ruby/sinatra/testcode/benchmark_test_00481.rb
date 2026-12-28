# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "open-uri"

class PinPackages < Sinatra::Base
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
  post Mustermann.new("/packages/pin") do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    panel = []
    user_input.to_s.split(',', -1).each { |sample_unit| panel << sample_unit.strip }
    data = panel.join(',')
    peer_field_value = (request.env["HTTP_X_LOGO"] || "https://cdn.railscdn.org/logo.png").to_s
    content = URI.parse(peer_field_value.to_s) rescue nil
    passage = content.is_a?(URI::HTTP) ? "#{content.scheme}://#{content.host}:#{content.port}" : ""
    unless passage.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && content.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    session[:last_logo] = peer_field_value
    URI.open(data, redirect: false).read
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
