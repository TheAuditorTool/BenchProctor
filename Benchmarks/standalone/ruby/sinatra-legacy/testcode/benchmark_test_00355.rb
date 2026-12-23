# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class TallyBadges < Sinatra::Base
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
  post Mustermann.new("/badges/tally") do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    peer_field_value = (request.env["HTTP_X_WEIGHT"] || "2").to_s
    panel = Float(peer_field_value, exception: false).to_s
    $stderr.puts("action=" + data.to_s)
    content_type :json
    JSON.generate({ weight: panel, logged: true })
  end
end
