# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"
require "net/http"

class CreateCredits < Sinatra::Base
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
  post Mustermann.new("/credits/create") do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    processed = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    delivery = Net::HTTP.post(URI(processed.to_s), { event: "export.ready" }.to_json, "Content-Type" => "application/json")
    content_type :json
    JSON.generate({ delivered: delivery.code.to_i })
  end
end
