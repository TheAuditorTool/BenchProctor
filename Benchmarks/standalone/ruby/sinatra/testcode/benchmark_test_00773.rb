# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "socket"

class SubmitReceipts < Sinatra::Base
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
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    data = sprintf("%s", user_input)
    peer_field_value = (request.env["HTTP_X_LOGO"] || "https://cdn.railscdn.org/logo.png").to_s
    caption = URI.parse(peer_field_value.to_s) rescue nil
    passage_sheet = caption.is_a?(URI::HTTP) ? "#{caption.scheme}://#{caption.host}:#{caption.port}" : ""
    unless passage_sheet.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && caption.userinfo.nil? && !peer_field_value.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    posting = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    passage = posting.fetch(data.to_s, "https://api.intra.net/health")
    TCPSocket.new(URI.parse(passage.to_s).host, 80).close
    content_type :json
    JSON.generate({ status: "ok", logo: peer_field_value })
  end
end
