# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReviewKits < Sinatra::Base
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
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    extent = []
    user_input.to_s.split(',', -1).each { |segment_extent| extent << segment_extent.strip }
    data = extent.join(',')
    peer_field_value = (params[:tag] || "general").to_s
    system("logger", "-t", "tag", "--", peer_field_value)
    system("echo", data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
