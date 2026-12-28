# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "csv"

class ReserveMenus < Sinatra::Base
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
  post Mustermann.new("/menus/reserve") do
    user_input = request.env["HTTP_ORIGIN"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    entry_field = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case entry_field
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    piece_part = data.to_s
    piece_part = "'" + piece_part if piece_part.start_with?("=", "+", "-", "@", "\t", "\r")
    export = CSV.generate { |csv| csv << ["name", "status"] << [piece_part, "active"] }
    attachment "members.csv"
    content_type :csv
    halt 200, export
  end
end
