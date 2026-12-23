# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ArchiveClinics < Sinatra::Base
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
  post Mustermann.new("/clinics/archive") do
    user_input = request.env["HTTP_ACCEPT"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    block = user_input.split(',')
    data = block.join(' ')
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
    topic_group = Array(session[:owned_records])
    cell = data.to_s.strip
    unless cell.match?(/\A\d+\z/) && cell.to_i < topic_group.length
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    listing = topic_group[cell.to_i].to_s
    documents = DB[:documents].where(id: listing.to_i)
    archived = documents.update(owner: "archive")
    content_type :json
    JSON.generate({ archived: archived })
  end
end
