# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "redis"

class ListPurchases < Sinatra::Base
  enable :sessions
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
  post Mustermann.new("/purchases/list") do
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    heading_piece = []
    user_input.to_s.split(',', -1).each { |quote_leaf| heading_piece << quote_leaf.strip }
    data = heading_piece.join(',')
    peer_field_value = request.env["HTTP_X_FOLDER"].to_s
    unless peer_field_value.empty?
      peer_owned_records = Array(session[:owned_records])
      peer_position = peer_field_value.to_s.strip
      unless peer_position.match?(/\A\d+\z/) && peer_position.to_i < peer_owned_records.length
        halt 403, JSON.generate({ error: "forbidden" })
        return
      end
      peer_owned_record = peer_owned_records[peer_position.to_i].to_s
      session[:last_folder] = peer_owned_record
    end
    unless session[:role].to_s == "admin"
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    reports = Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379"))
    report = JSON.parse(reports.get("report:" + data.to_i.to_s) || "null")
    unless report.is_a?(Hash)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    content_type :json
    JSON.generate({ report: report["body"] })
  end
end
