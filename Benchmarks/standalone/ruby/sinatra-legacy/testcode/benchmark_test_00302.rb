# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ReassignPortfolios < Sinatra::Base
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
  post Mustermann.new("/portfolios/reassign") do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |notice| notice.provided? && notice.basic? ? notice.username : "" }.to_s
    fragment_block = -> { user_input.to_s.strip }
    data = fragment_block.call
    peer_field_value = params[:drafts].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    session[:last_drafts] = !peer_field_value.empty?
    documents = DB[:documents].where(id: data.to_i, owner: session[:user].to_s)
    archived = documents.update(owner: "archive")
    content_type :json
    JSON.generate({ archived: archived })
  end
end
