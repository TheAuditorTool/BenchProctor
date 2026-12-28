# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ResumeKits < Sinatra::Base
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
    user_input = params[:q].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "#{user_input}"
    unless data =~ /\A[\w\s'.-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    updated = DB[:users].with_sql_update("UPDATE users SET locked = 1 WHERE id = '" + data + "'")
    content_type :json
    JSON.generate({ updated: updated })
  end
end
