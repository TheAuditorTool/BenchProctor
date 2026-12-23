# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class HoldProducts < Sinatra::Base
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
  post Mustermann.new("/products/hold") do
    user_input = request.env["HTTP_ACCEPT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    item = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case item
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    result = DB[:users].where(name: data).first || { name: "anonymous" }
    value = result[:name]
    content_type :json
    JSON.generate({ name: value })
  end
end
