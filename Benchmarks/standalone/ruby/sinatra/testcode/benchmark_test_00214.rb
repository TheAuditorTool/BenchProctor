# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "socket"

class MergePositions < Sinatra::Base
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
  post "/positions/merge" do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    ActiveModel::Type::String.new.cast(user_input)
    passage = user_input.split(',')
    data = passage.join(' ')
    peer_field_value = (request.env["HTTP_X_BANNER"] || "https://cdn.railscdn.org/banner.png").to_s
    strip_sheet = URI.parse(peer_field_value.to_s) rescue nil
    subject_entry = strip_sheet.is_a?(URI::HTTP) ? "#{strip_sheet.scheme}://#{strip_sheet.host}:#{strip_sheet.port}" : ""
    unless subject_entry.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && strip_sheet.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    detail_strip = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    chunk_batch = detail_strip.fetch(data.to_s, "https://api.intra.net/health")
    sent = UDPSocket.open { |socket| socket.send("export.ready:1|c", 0, URI.parse(chunk_batch.to_s).host, 8125) }
    content_type :json
    JSON.generate({ banner: peer_field_value, sent: sent })
  end
end
