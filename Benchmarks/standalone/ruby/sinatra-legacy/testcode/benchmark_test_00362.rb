# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class BatchCourses < Sinatra::Base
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
  post "/courses/batch" do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    data = [user_input, nil].compact.first
    peer_field_value = request.env["HTTP_X_HIDDEN"].to_s
    if !peer_field_value.empty? && session[:role].to_s != "admin"
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    documents = DB[:documents].where(id: data.to_i, owner: session[:user].to_s)
    removed = documents.delete
    content_type :json
    JSON.generate({ hidden: !peer_field_value.empty?, removed: removed })
  end
end
