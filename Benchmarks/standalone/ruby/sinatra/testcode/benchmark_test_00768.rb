# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "csv"
require "dry/schema"

class BatchInspections < Sinatra::Base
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
  post "/" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |block| block.provided? && block.basic? ? block.username : "" }.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    column_sheet = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = column_sheet["value"]
    peer_field_value = (params[:comment] || "none").to_s
    peer_field_value = "'" + peer_field_value if peer_field_value.start_with?("=", "+", "-", "@", "\t", "\r")
    File.write("/var/app/exports/comments.csv", CSV.generate_line([peer_field_value]), mode: "a")
    cell = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9 _.#%]+\z/) }
    unless cell.call(value: data.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    row = [data.to_s, "active"].join(",")
    File.write("/var/app/exports/members.csv", row + "\n", mode: "a")
    content_type :json
    JSON.generate({ exported: true })
  end
end
