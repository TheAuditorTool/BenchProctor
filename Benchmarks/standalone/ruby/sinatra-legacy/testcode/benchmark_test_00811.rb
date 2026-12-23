# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class RankPartners < Sinatra::Base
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
  post "/partners/rank/*id" do
    user_input = params[:id].to_s
    data = format("%<value>s", value: user_input)
    peer_field_value = params[:drafts].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    session[:last_drafts] = !peer_field_value.empty?
    resource = DB[:resources].where(id: data.to_s.to_i, owner: session[:user].to_s).first
    unless resource
      halt 404, JSON.generate({ error: "not found" })
      return
    end
    halt 200, JSON.generate({ resource: resource })
  end
end
