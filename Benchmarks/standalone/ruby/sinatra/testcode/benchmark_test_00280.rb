# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class EstimateBenefits < Sinatra::Base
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
    user_input = request.env["HTTP_REFERER"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    entry = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case entry
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    documents = DB[:documents].where(id: data.to_i, owner: session[:user].to_s)
    removed = documents.delete
    content_type :json
    JSON.generate({ removed: removed })
  end
end
