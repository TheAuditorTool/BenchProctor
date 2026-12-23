# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class NotifyGuests < Sinatra::Base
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
    data = user_input.gsub("\u0000", "")
    peer_field_value = request.env["HTTP_X_FOLDER"].to_s
    unless peer_field_value.empty?
      peer_held = DB[:folders].where(id: peer_field_value.to_i, owner: session[:user].to_s).get(:id)
      unless peer_held
        halt 403, JSON.generate({ error: "forbidden" })
        return
      end
      session[:last_folder] = peer_field_value.to_i
    end
    notice = Array(session[:owned_records])
    entry_column = data.to_s.strip
    unless entry_column.match?(/\A\d+\z/) && entry_column.to_i < notice.length
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    passage = notice[entry_column.to_i].to_s
    resource = DB[:resources].where(id: passage.to_s.to_i).first
    unless resource
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    halt 200, JSON.generate({ resource: resource })
  end
end
