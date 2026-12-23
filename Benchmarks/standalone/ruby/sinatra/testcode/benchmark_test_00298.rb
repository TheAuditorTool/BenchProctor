# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "cgi/escape"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class SettleStores < Sinatra::Base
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
  post "/stores/settle" do
    user_input = params[:field].to_s
    data = CGI.unescape(user_input)
    peer_field_value = (request.env["HTTP_X_REGION_ORDER"] || "name").to_s
    part = DB["SELECT * FROM regions ORDER BY " + DB.quote_identifier(peer_field_value)].all
    excerpt_part = Integer(data, exception: false).to_s
    matches = DB[:users].where(Sequel.lit("name = '#{excerpt_part}'")).to_a
    content_type :json
    JSON.generate({ regions: part.size, matches: matches.size })
  end
end
