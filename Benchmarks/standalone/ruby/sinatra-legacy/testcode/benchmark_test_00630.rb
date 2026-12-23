# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class DetailTeams < Sinatra::Base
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
    block = []
    user_input.to_s.split(',', -1).each { |memo_lot| block << memo_lot.strip }
    data = block.join(',')
    resource = DB[:resources].where(id: data.to_s.to_i).first
    unless resource
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    halt 200, JSON.generate({ resource: resource })
  end
end
