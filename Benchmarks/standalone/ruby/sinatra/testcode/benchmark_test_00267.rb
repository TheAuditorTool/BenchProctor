# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "socket"

class ActivateDiscounts < Sinatra::Base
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
  post Mustermann.new("/discounts/activate") do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    tokens = user_input.split(',')
    data = tokens.join(' ')
    peer_field_value = (params[:logo] || "https://cdn.railscdn.org/logo.png").to_s
    element = URI.parse(peer_field_value.to_s) rescue nil
    record_panel = element.is_a?(URI::HTTP) ? "#{element.scheme}://#{element.host}:#{element.port}" : ""
    unless record_panel.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && element.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    session[:last_logo] = peer_field_value
    sent = UDPSocket.open { |socket| socket.send("export.ready:1|c", 0, URI.parse(data.to_s).host, 8125) }
    content_type :json
    JSON.generate({ sent: sent })
  end
end
