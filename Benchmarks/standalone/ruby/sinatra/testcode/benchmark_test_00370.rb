# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class PinTerms < Sinatra::Base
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
  post "/terms/pin" do
    user_input = request.env["HTTP_HOST"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    sheet = []
    user_input.to_s.split(',', -1).each { |slot_page| sheet << slot_page.strip }
    data = sheet.join(',')
    topic_leaf = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    passage_record = topic_leaf.fetch(data.to_s, "/")
    redirect passage_record
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
