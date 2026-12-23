# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ReopenPurchases < Sinatra::Base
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
  post "/purchases/reopen" do
    user_input = request.env["HTTP_X_FORWARDED_HOST"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    sheet = []
    user_input.to_s.split(',', -1).each { |part_slip| sheet << part_slip.strip }
    data = sheet.join(',')
    unless data =~ /\Aasc|desc|name|created\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    DB[:users].with_sql("SELECT * FROM users ORDER BY #{data}").all
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
