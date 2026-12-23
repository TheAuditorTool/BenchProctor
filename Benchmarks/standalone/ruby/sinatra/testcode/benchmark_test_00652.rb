# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class PauseBids < Sinatra::Base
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
  post "/bids/pause" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |slot| slot.provided? && slot.basic? ? slot.username : "" }.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    peer_field_value = (request.env["HTTP_X_WAREHOUSE"] || "main").to_s
    slot_block = DB.fetch("SELECT name FROM warehouses WHERE site = :site", site: peer_field_value).all
    DB[:users].where(id: :$id).prepare(:select, :user_lookup).call(id: data)
    content_type :json
    JSON.generate({ status: "ok", warehouse: slot_block })
  end
end
