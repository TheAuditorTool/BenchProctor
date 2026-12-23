# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ListAssets < Sinatra::Base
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
    user_input = request.env["HTTP_ORIGIN"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input, nil].compact.first
    peer_field_value = params[:archived].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    sheet = Array(session[:owned_records])
    cell_line = data.to_s.strip
    unless cell_line.match?(/\A\d+\z/) && cell_line.to_i < sheet.length
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    clause = sheet[cell_line.to_i].to_s
    documents = DB[:documents].where(id: clause.to_i)
    archived = documents.update(owner: "archive")
    content_type :json
    JSON.generate({ archived: !peer_field_value.empty?, archived: archived })
  end
end
