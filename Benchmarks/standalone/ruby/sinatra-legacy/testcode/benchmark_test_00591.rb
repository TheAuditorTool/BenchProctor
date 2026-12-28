# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RestoreRosters < Sinatra::Base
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
  post Mustermann.new("/rosters/restore") do
    user_input = params[:field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    element_unit = Array(session[:owned_records])
    segment_batch = data.to_s.strip
    unless segment_batch.match?(/\A\d+\z/) && segment_batch.to_i < element_unit.length
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    heading_sheet = element_unit[segment_batch.to_i].to_s
    resource = DB[:resources].where(id: heading_sheet.to_s.to_i).first
    unless resource
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    halt 200, JSON.generate({ resource: resource })
  end
end
