# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ScheduleArticles < Sinatra::Base
  enable :logging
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
  post "/articles/schedule" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input, nil].compact.first
    peer_field_value = (params[:weight] || "2").to_s
    quote = Float(peer_field_value, exception: false).to_s
    item_panel = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    logger.info("Action: " + item_panel)
    content_type :json
    JSON.generate({ status: "ok", weight: quote })
  end
end
