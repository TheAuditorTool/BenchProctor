# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"

class SplitEstimates < Sinatra::Base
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
  post "/estimates/split" do
    user_input = request.body.read
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    destinations = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    processed = destinations.fetch(data.to_s, "/")
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(processed.to_s) + "\">"
    content_type :html
    page
  end
end
