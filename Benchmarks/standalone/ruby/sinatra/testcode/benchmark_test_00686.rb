# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "nokogiri"

class ScheduleEvents < Sinatra::Base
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
  post "/events/schedule" do
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    card_tile = { payload: user_input.to_s }
    data = card_tile.fetch(:payload)
    doc = Nokogiri::XML(data) { |config| config.nonet.nodtdload }
    content_type :json
    JSON.generate({ name: doc.at_xpath("//name")&.text })
  end
end
