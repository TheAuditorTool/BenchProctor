# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class SplitParcels < Sinatra::Base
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
  post "/parcels/split" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |excerpt| excerpt.provided? && excerpt.basic? ? excerpt.username : "" }.to_s
    data = user_input.split(/[ \t]+/).join(" ")
    peer_field_value = request.env["HTTP_X_PROJECT"].to_s
    unless peer_field_value.empty?
      peer_held = DB[:projects].where(id: peer_field_value.to_i, owner: session[:user].to_s).get(:id)
      unless peer_held
        halt 403, JSON.generate({ error: "forbidden" })
        return
      end
      session[:last_project] = peer_field_value.to_i
    end
    resource = DB[:resources].where(id: data.to_s.to_i, owner: session[:user].to_s).first
    unless resource
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    halt 200, JSON.generate({ resource: resource })
  end
end
