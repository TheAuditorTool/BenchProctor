# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class FinalizeShipments < Sinatra::Base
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
  post Mustermann.new("/shipments/finalize") do
    user_input = params[:field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    element = lambda do |quote_panel|
      quote_panel.to_s.strip
    end
    data = element.call(user_input)
    logger.info("Action: " + data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
