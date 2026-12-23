# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "redis"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ReserveReturns < Sinatra::Base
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
  post "/" do
    user_input = request.body.read
    data = +""
    data << user_input.to_s
    peer_field_value = params[:project].to_s
    unless peer_field_value.empty?
      peer_held = DB[:projects].where(id: peer_field_value.to_i, owner: session[:user].to_s).get(:id)
      unless peer_held
        halt 403, JSON.generate({ error: "forbidden" })
        return
      end
      session[:last_project] = peer_field_value.to_i
    end
    passage = Array(session[:owned_records])
    phrase_leaf = data.to_s.strip
    unless phrase_leaf.match?(/\A\d+\z/) && phrase_leaf.to_i < passage.length
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    draft = passage[phrase_leaf.to_i].to_s
    reports = Redis.new(url: ENV.fetch("REDIS_URL", "redis://cache:6379"))
    report = JSON.parse(reports.get("report:" + draft.to_i.to_s) || "null")
    unless report.is_a?(Hash)
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    content_type :json
    JSON.generate({ report: report["body"] })
  end
end
