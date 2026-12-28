# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "net/http"

class SplitPositions < Sinatra::Base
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
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    summary_record = ->(memo_slip) { memo_slip.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = summary_record.call(user_input)
    target_uri = URI.parse(data.to_s) rescue nil
    origin = target_uri.is_a?(URI::HTTP) ? "#{target_uri.scheme}://#{target_uri.host}:#{target_uri.port}" : ""
    unless origin.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && target_uri.userinfo.nil? && !data.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    uri = URI(data.to_s)
    probe = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https", open_timeout: 5, read_timeout: 5) { |http| http.head(uri.request_uri) }
    content_type :json
    JSON.generate({ reachable: probe.is_a?(Net::HTTPSuccess) })
  end
end
