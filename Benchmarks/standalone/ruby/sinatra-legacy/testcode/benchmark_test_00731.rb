# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ListContracts < Sinatra::Base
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
    draft = []
    user_input.to_s.split(',', -1).each { |cell_column| draft << cell_column.strip }
    data = draft.join(',')
    passage = Array(session[:owned_records])
    listing = data.to_s.strip
    unless listing.match?(/\A\d+\z/) && listing.to_i < passage.length
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    block = passage[listing.to_i].to_s
    resource = DB[:resources].where(id: block.to_s.to_i).first
    unless resource
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    halt 200, JSON.generate({ resource: resource })
  end
end
