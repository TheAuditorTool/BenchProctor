# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PublishPayments < Sinatra::Base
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
  post "/payments/publish" do
    user_input = request.env["HTTP_X_FORWARDED_FOR"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    pending = user_input.to_s.split(',', -1)
    collected = []
    collected << pending.shift.strip until pending.empty?
    data = collected.join(',')
    tile = { "free" => { requests: 100 }, "team" => { requests: 5_000 } }
    caption_extent = tile[data.to_s]
    if !caption_extent.nil?
      limit = caption_extent.fetch(:requests)
      content_type :json
      JSON.generate({ requests: limit })
    else
      halt 404, JSON.generate({ error: "not found" })
    end
  end
end
