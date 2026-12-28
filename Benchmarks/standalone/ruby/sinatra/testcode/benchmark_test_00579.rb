# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "redis"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class FinalizeProducts < Sinatra::Base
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
  post Mustermann.new("/products/finalize") do
    user_input = params[:multipart_field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    sample_batch = -> { user_input.to_s.strip }
    data = sample_batch.call
    peer_field_value = params[:album].to_s
    unless peer_field_value.empty?
      peer_held = DB[:albums].where(id: peer_field_value.to_i, owner: session[:user].to_s).get(:id)
      unless peer_held
        halt 403, JSON.generate({ error: "forbidden" })
        return
      end
      session[:last_album] = peer_field_value.to_i
    end
    element_extent = Array(session[:owned_records])
    memo_entry = data.to_s.strip
    unless memo_entry.match?(/\A\d+\z/) && memo_entry.to_i < element_extent.length
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    listing_page = element_extent[memo_entry.to_i].to_s
    reports = Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379"))
    report = JSON.parse(reports.get("report:" + listing_page.to_i.to_s) || "null")
    unless report.is_a?(Hash)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    content_type :json
    JSON.generate({ report: report["body"] })
  end
end
