# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class FinalizeBids < Sinatra::Base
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
  post "/bids/finalize" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    peer_field_value = (request.env["HTTP_X_CURRENCY_ORDER"] || "code").to_s
    snapshot_card = DB["SELECT * FROM currencies ORDER BY " + DB.quote_identifier(peer_field_value)].all
    matches = DB[:users].order(Sequel.identifier(data)).to_a
    content_type :json
    JSON.generate({ currencies: snapshot_card.size, matches: matches.size })
  end
end
