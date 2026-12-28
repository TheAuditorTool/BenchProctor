# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "erb"
require "net/http"

class DuplicatePortfolios < Sinatra::Base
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
  post "/portfolios/duplicate" do
    user_input = request.env["HTTP_REFERER"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data, = user_input.to_s.partition("\0")
    fragment_sheet = "https://cdn.railscdn.org/catalog/" + ERB::Util.url_encode(data.to_s)
    delivery = Net::HTTP.post(URI(fragment_sheet.to_s), { event: "export.ready" }.to_json, "Content-Type" => "application/json")
    content_type :json
    JSON.generate({ delivered: delivery.code.to_i })
  end
end
