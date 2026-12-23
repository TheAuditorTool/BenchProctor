# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "socket"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ScheduleCampaigns < Sinatra::Base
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
  post Mustermann.new("/campaigns/schedule") do
    user_input = DB[:kv_cache].where(k: "draft:schedule_campaigns").get(:value).to_s
    data = "%s" % user_input
    target_uri = URI.parse(data.to_s) rescue nil
    origin = target_uri.is_a?(URI::HTTP) ? "#{target_uri.scheme}://#{target_uri.host}:#{target_uri.port}" : ""
    unless origin.match?(/\A(https:\/\/(api\.intra\.net|cdn\.railscdn\.org):443|http:\/\/(api\.intra\.net|cdn\.railscdn\.org):80)\z/) && target_uri.userinfo.nil? && !data.to_s.match?(/[\x00-\x20\x7f\\]/)
      halt 403, JSON.generate({ error: "forbidden host" })
      return
    end
    sent = UDPSocket.open { |socket| socket.send("export.ready:1|c", 0, URI.parse(data.to_s).host, 8125) }
    content_type :json
    JSON.generate({ sent: sent })
  end

  post Mustermann.new("/campaigns/schedule/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:schedule_campaigns", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
