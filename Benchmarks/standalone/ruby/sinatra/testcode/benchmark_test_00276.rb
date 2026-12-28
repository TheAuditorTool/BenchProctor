# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "csv"

class ShowGrants < Sinatra::Base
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
  post Mustermann.new("/grants/show") do
    user_input = params[:multipart_field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = "#{user_input}"
    peer_field_value = (request.env["HTTP_X_REASON"] || "none").to_s
    peer_field_value = "'" + peer_field_value if peer_field_value.start_with?("=", "+", "-", "@", "\t", "\r")
    File.write("/var/app/exports/reasons.csv", CSV.generate_line([peer_field_value]), mode: "a")
    summary = data.to_s
    summary = "'" + summary if summary.start_with?("=", "+", "-", "@", "\t", "\r")
    row = ["\"" + summary.gsub("\"", "\"\"") + "\"", "active"].join(",")
    File.write("/var/app/exports/members.csv", row + "\n", mode: "a")
    content_type :json
    JSON.generate({ exported: true })
  end
end
