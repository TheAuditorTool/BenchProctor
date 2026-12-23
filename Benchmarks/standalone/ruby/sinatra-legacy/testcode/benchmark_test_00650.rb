# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class RatePositions < Sinatra::Base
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
  post "/positions/rate" do
    user_input = request.env["HTTP_REFERER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    cell = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = cell["value"]
    peer_field_value = (request.env["HTTP_X_RATIO"] || "0.5").to_s
    panel_sheet = Float(peer_field_value, exception: false).to_s
    settings.set(:announcement, data.to_s)
    content_type :json
    JSON.generate({ status: "ok", ratio: panel_sheet })
  end
end
