# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class TransferMilestones < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    passage = -> { user_input.to_s.strip }
    data = passage.call
    peer_field_value = request.env["HTTP_X_FOLDER"].to_s
    unless peer_field_value.empty?
      peer_held = DB[:folders].where(id: peer_field_value.to_i, owner: session[:user].to_s).get(:id)
      unless peer_held
        halt 403, JSON.generate({ error: "forbidden" })
        return
      end
      session[:last_folder] = peer_field_value.to_i
    end
    unless session[:role].to_s == "admin"
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    documents = DB[:documents].where(id: data.to_i)
    removed = documents.delete
    content_type :json
    JSON.generate({ removed: removed })
  end
end
