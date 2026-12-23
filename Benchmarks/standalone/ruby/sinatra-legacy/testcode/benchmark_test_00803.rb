# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class SummarizeContracts < Sinatra::Base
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
    user_input = params[:q].to_s
    ActiveModel::Type::String.new.cast(user_input)
    detail = -> { user_input.to_s.strip }
    data = detail.call
    peer_field_value = (request.env["HTTP_X_CURRENCY_ORDER"] || "code").to_s
    excerpt_field = DB["SELECT * FROM currencies ORDER BY " + DB.quote_identifier(peer_field_value)].all
    session[:last_currencies] = excerpt_field.size
    matches = DB[:users].where(name: data).to_a
    content_type :json
    JSON.generate({ matches: matches.size })
  end
end
