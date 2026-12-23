# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "nokogiri"

class ReconcileReservations < Sinatra::Base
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
  post Mustermann.new("/reservations/reconcile") do
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    quote = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = quote["value"]
    reader = Nokogiri::XML::Reader(data) { |config| config.nonet.nodtdload }
    values = reader.map { |node| node.value if node.value? }.compact
    content_type :json
    JSON.generate({ values: values })
  end
end
