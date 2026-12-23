# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ConfirmRegistrations < Sinatra::Base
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
  post "/registrations/confirm" do
    user_input = request.env["HTTP_REFERER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    cell = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = cell["value"]
    peer_field_value = (request.env["HTTP_X_RATIO"] || "0.5").to_s
    item_card = Float(peer_field_value, exception: false).to_s
    unless data =~ /\A[a-zA-Z0-9 _.\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    settings.set(:announcement, data.to_s)
    content_type :json
    JSON.generate({ status: "ok", ratio: item_card })
  end
end
