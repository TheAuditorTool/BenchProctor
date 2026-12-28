# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class SuspendProducts < Sinatra::Base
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
    user_input = request.cookies["session_token"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    remark_field = user_input.to_s.split(',', -1)
    cell = []
    cell << remark_field.shift.strip until remark_field.empty?
    data = cell.join(',')
    peer_field_value = (request.env["HTTP_X_BANNER"] || "https://cdn.railscdn.org/banner.png").to_s
    element = URI.parse(peer_field_value.to_s) rescue nil
    sample = element.is_a?(URI::HTTP) ? "#{element.scheme}://#{element.host}:#{element.port}" : ""
    unless sample.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && element.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    session[:last_banner] = peer_field_value
    response.redirect(data, 303)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
