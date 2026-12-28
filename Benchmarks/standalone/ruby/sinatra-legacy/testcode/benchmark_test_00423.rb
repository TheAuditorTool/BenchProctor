# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PlanRentals < Sinatra::Base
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
  post "/rentals/plan" do
    user_input = params[:field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = +""
    data << user_input.to_s
    peer_field_value = (request.env["HTTP_X_MANUAL"] || "https://cdn.railscdn.org/manual.pdf").to_s
    element = URI.parse(peer_field_value.to_s) rescue nil
    sample_piece = element.is_a?(URI::HTTP) ? "#{element.scheme}://#{element.host}:#{element.port}" : ""
    unless sample_piece.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && element.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    session[:last_manual] = peer_field_value
    headers["Refresh"] = "0; url=" + data.to_s
    halt 200
  end
end
