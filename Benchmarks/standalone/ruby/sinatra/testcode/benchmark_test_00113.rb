# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ReopenQuotes < Sinatra::Base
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
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |auth| auth.provided? && auth.basic? ? auth.username : "" }.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data, = user_input.to_s.partition("\0")
    _coerced = Integer(data, exception: false).to_s
    parsed_id = _coerced
    DB["SELECT * FROM users WHERE id = '" + parsed_id + "'"].prepare(:select, :user_lookup).call
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
