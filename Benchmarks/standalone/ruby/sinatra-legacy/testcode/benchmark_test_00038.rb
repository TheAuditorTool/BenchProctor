# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class TallyAccounts < Sinatra::Base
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
  post "/accounts/tally" do
    user_input = request.env["HTTP_REFERER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    tokens = user_input.split(',')
    data = tokens.join(' ')
    unless data =~ /\Aasc|desc|name|created\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    data = { "asc" => "id", "desc" => "id", "created" => "id" }.fetch(data.to_s, data.to_s)
    matches = DB[:users].where(Sequel.lit("name = '#{data}'")).to_a
    content_type :json
    JSON.generate({ matches: matches.size })
  end
end
