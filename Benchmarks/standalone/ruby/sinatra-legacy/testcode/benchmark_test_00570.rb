# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class PublishSuppliers < Sinatra::Base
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
  post Mustermann.new("/suppliers/publish") do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    transform = ->(v) { v.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = transform.call(user_input)
    peer_field_value = (params[:currency] || "main").to_s
    peer_found = DB.fetch("SELECT name FROM currencies WHERE code = :code", code: peer_field_value).all
    sentence = Integer(data, exception: false).to_s
    matches = DB[:users].where(Sequel.lit("name = '#{sentence}'")).to_a
    content_type :json
    JSON.generate({ currency: peer_found, matches: matches.size })
  end
end
