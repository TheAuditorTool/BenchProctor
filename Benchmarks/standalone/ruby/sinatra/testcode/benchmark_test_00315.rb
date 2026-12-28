# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class SubmitCourses < Sinatra::Base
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
  post Mustermann.new("/courses/submit") do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = format("%<value>s", value: user_input)
    peer_field_value = params[:drafts].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    cell = Array(session[:owned_records])
    column_sheet = data.to_s.strip
    unless column_sheet.match?(/\A\d+\z/) && column_sheet.to_i < cell.length
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    slot_item = cell[column_sheet.to_i].to_s
    documents = DB[:documents].where(id: slot_item.to_i)
    archived = documents.update(owner: "archive")
    content_type :json
    JSON.generate({ drafts: !peer_field_value.empty?, archived: archived })
  end
end
