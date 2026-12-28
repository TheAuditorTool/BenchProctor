# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"
require "net/http"

class RescheduleUnits < Sinatra::Base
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
  post "/units/reschedule" do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    data = "#{user_input}"
    peer_field_value = (params[:region] || "north").to_s
    peer_processed = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(peer_field_value.to_s)
    target_uri = URI.parse(data.to_s) rescue nil
    origin = target_uri.is_a?(URI::HTTP) ? "#{target_uri.scheme}://#{target_uri.host}:#{target_uri.port}" : ""
    unless origin.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && target_uri.userinfo.nil? && !data.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    uri = URI.parse(data.to_s)
    outbound = Net::HTTP::Get.new(uri)
    http = Net::HTTP.new(uri.host, uri.port)
    http.use_ssl = uri.scheme == "https"
    reply = http.request(outbound)
    content_type :json
    JSON.generate({ region: peer_processed, upstream_status: reply.code.to_i })
  end
end
