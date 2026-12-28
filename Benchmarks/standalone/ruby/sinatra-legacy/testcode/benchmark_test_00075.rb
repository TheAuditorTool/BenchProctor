# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class EstimateProjects < Sinatra::Base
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
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    column_entry = []
    user_input.to_s.split(',', -1).each { |heading_part| column_entry << heading_part.strip }
    data = column_entry.join(',')
    peer_field_value = params[:archived].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    session[:last_archived] = !peer_field_value.empty?
    documents = DB[:documents].where(id: data.to_i, owner: session[:user].to_s)
    archived = documents.update(owner: "archive")
    content_type :json
    JSON.generate({ archived: archived })
  end
end
