# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PublishItineraries < Sinatra::Base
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
  post "/itineraries/publish" do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[0, 1_048_576]
    peer_field_value = (request.env["HTTP_X_THEME"] || "config.json").to_s
    unless %w[config.json index.html readme.md].include?(peer_field_value.to_s)
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    peer_checked_path = "/var/app/data/" + peer_field_value
    phrase = "/var/app/data/" + File.basename(data)
    File.delete(phrase)
    content_type :json
    JSON.generate({ status: "ok", theme: File.file?(peer_checked_path) })
  end
end
