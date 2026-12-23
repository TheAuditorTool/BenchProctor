# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ArchiveArticles < Sinatra::Base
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
  post "/articles/archive" do
    user_input = params[:field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input, nil].compact.first
    peer_field_value = (request.env["HTTP_X_BANNER"] || "https://cdn.railscdn.org/banner.png").to_s
    segment = URI.parse(peer_field_value.to_s) rescue nil
    strip_batch = segment.is_a?(URI::HTTP) ? "#{segment.scheme}://#{segment.host}:#{segment.port}" : ""
    unless strip_batch.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && segment.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    session[:last_banner] = peer_field_value
    headers["Location"] = data
    halt 302
  end
end
