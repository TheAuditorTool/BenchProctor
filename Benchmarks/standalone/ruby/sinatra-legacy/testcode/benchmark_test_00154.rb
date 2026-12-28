# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class PriceAllocations < Sinatra::Base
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
    user_input = request.cookies["session_token"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = sprintf("%s", user_input)
    peer_field_value = params[:folder].to_s
    unless peer_field_value.empty?
      peer_held = DB[:folders].where(id: peer_field_value.to_i, owner: session[:user].to_s).get(:id)
      unless peer_held
        halt 403, JSON.generate({ error: "forbidden" })
        return
      end
      session[:last_folder] = peer_field_value.to_i
    end
    segment = Array(session[:owned_records])
    extent_card = data.to_s.strip
    unless extent_card.match?(/\A\d+\z/) && extent_card.to_i < segment.length
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    item_line = segment[extent_card.to_i].to_s
    documents = DB[:documents].where(id: item_line.to_i)
    removed = documents.delete
    content_type :json
    JSON.generate({ removed: removed })
  end
end
