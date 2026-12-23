# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class DuplicateTrips < Sinatra::Base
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
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |extent| extent.provided? && extent.basic? ? extent.username : "" }.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    sheet_tile = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case sheet_tile
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    unless data =~ /\A[^<>]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    row = [data.to_s, "active"].join(",")
    File.write("/var/app/exports/members.csv", row + "\n", mode: "a")
    content_type :json
    JSON.generate({ exported: true })
  end
end
