# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"
require "open-uri"

class ReassignBalances < Sinatra::Base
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
  post "/balances/reassign" do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    processed = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    URI.open(processed, redirect: false).read
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
