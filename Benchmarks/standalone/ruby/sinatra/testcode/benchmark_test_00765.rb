# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ScheduleInspections < Sinatra::Base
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
  post Mustermann.new("/inspections/schedule") do
    user_input = request.env["HTTP_ORIGIN"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    phrase = user_input.to_s.split(',', -1)
    block_sheet = []
    block_sheet << phrase.shift.strip until phrase.empty?
    data = block_sheet.join(',')
    profile = (JSON.parse(data.to_s) rescue {})["profile"]
    return halt 404, JSON.generate({ error: "not found" }) if profile.nil?
    email = profile.dig("contact", "email")
    content_type :json
    JSON.generate({ email: email })
  end
end
