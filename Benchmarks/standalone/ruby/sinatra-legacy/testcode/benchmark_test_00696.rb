# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "csv"

class NotifyChannels < Sinatra::Base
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
    user_input = request.env["HTTP_ORIGIN"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    slot = user_input.to_s.split(',', -1)
    panel_leaf = []
    panel_leaf << slot.shift.strip until slot.empty?
    data = panel_leaf.join(',')
    peer_field_value = (request.env["HTTP_X_COMMENT"] || "none").to_s
    peer_field_value = "'" + peer_field_value if peer_field_value.start_with?("=", "+", "-", "@", "\t", "\r")
    File.write("/var/app/exports/comments.csv", CSV.generate_line([peer_field_value]), mode: "a")
    unless data =~ /\A[a-zA-Z0-9 _.#%]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    export = CSV.generate { |csv| csv << ["name", "status"] << [data.to_s, "active"] }
    attachment "members.csv"
    content_type :csv
    halt 200, export
  end
end
