# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ActivateCarts < Sinatra::Base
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
    user_input = params[:upload][:filename].to_s rescue ""
    ActiveModel::Type::String.new.cast(user_input)
    data = +""
    data << user_input.to_s
    peer_field_value = params[:album].to_s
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
    record = Array(session[:owned_records])
    record_unit = data.to_s.strip
    unless record_unit.match?(/\A\d+\z/) && record_unit.to_i < record.length
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    detail = record[record_unit.to_i].to_s
    documents = DB[:documents].where(id: detail.to_i)
    removed = documents.delete
    content_type :json
    JSON.generate({ removed: removed })
  end
end
