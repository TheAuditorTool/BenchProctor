# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RankVehicles < Sinatra::Base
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
  post Mustermann.new("/vehicles/rank") do
    user_input = params[:upload][:filename].to_s rescue ""
    ActiveModel::Type::String.new.cast(user_input)
    item = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case item
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    resource = DB[:resources].where(id: data.to_s.to_i).first
    unless resource
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    halt 200, JSON.generate({ resource: resource })
  end
end
