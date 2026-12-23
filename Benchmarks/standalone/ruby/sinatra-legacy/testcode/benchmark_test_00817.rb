# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "csv"

class CreatePurchases < Sinatra::Base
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
  post Mustermann.new("/purchases/create") do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    { value: user_input } => { value: data }
    element = data.to_s
    element = "'" + element if element.start_with?("=", "+", "-", "@", "\t", "\r")
    row = CSV.generate_line([element, "active"])
    File.write("/var/app/exports/members.csv", row, mode: "a")
    content_type :json
    JSON.generate({ exported: true })
  end
end
