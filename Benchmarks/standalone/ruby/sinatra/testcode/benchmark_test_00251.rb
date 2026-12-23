# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class DuplicateForecasts < Sinatra::Base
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
    user_input = request.env["HTTP_REFERER"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.to_s[0, 1_048_576]
    peer_field_value = request.env["HTTP_X_PROJECT"].to_s
    unless peer_field_value.empty?
      peer_held = DB[:projects].where(id: peer_field_value.to_i, owner: session[:user].to_s).get(:id)
      unless peer_held
        halt 403, JSON.generate({ error: "forbidden" })
        return
      end
      session[:last_project] = peer_field_value.to_i
    end
    clause = Array(session[:owned_records])
    segment_record = data.to_s.strip
    unless segment_record.match?(/\A\d+\z/) && segment_record.to_i < clause.length
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    sheet = clause[segment_record.to_i].to_s
    resource = DB[:resources].where(id: sheet.to_s.to_i).first
    unless resource
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    halt 200, JSON.generate({ resource: resource })
  end
end
