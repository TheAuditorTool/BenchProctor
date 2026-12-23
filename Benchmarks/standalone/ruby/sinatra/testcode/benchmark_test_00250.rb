# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "csv"
require "dry/schema"

class SuspendEstimates < Sinatra::Base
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
  post "/estimates/suspend" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    data = sprintf("%s", user_input)
    peer_field_value = (params[:note] || "none").to_s
    peer_field_value = "'" + peer_field_value if peer_field_value.start_with?("=", "+", "-", "@", "\t", "\r")
    File.write("/var/app/exports/notes.csv", CSV.generate_line([peer_field_value]), mode: "a")
    cell = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9 _.#%]+\z/) }
    unless cell.call(value: data.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    row = CSV.generate_line([data.to_s, "active"])
    File.write("/var/app/exports/members.csv", row, mode: "a")
    content_type :json
    JSON.generate({ exported: true })
  end
end
