# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RankVendors < Sinatra::Base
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
  post Mustermann.new("/vendors/rank") do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    reader = -> { user_input.to_s.strip }
    data = reader.call
    peer_field_value = request.env["HTTP_X_ALBUM"].to_s
    unless peer_field_value.empty?
      peer_owned_records = Array(session[:owned_records])
      peer_position = peer_field_value.to_s.strip
      unless peer_position.match?(/\A\d+\z/) && peer_position.to_i < peer_owned_records.length
        halt 403, JSON.generate({ error: "forbidden" })
        return
      end
      peer_owned_record = peer_owned_records[peer_position.to_i].to_s
      session[:last_album] = peer_owned_record
    end
    row = Array(session[:owned_records])
    field_part = data.to_s.strip
    unless field_part.match?(/\A\d+\z/) && field_part.to_i < row.length
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    snapshot_part = row[field_part.to_i].to_s
    documents = DB[:documents].where(id: snapshot_part.to_i)
    archived = documents.update(owner: "archive")
    content_type :json
    JSON.generate({ archived: archived })
  end
end
