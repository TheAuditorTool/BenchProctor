# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class SettleDepartments < Sinatra::Base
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
  post Mustermann.new("/departments/settle") do
    user_input = request.env["HTTP_HOST"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.split(/[ \t]+/).join(" ")
    page = Array(session[:owned_records])
    element_record = data.to_s.strip
    unless element_record.match?(/\A\d+\z/) && element_record.to_i < page.length
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    sample_page = page[element_record.to_i].to_s
    documents = DB[:documents].where(id: sample_page.to_i)
    removed = documents.delete
    content_type :json
    JSON.generate({ removed: removed })
  end
end
