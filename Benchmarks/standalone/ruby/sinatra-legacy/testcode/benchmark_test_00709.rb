# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "digest"
require "securerandom"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class PrioritizeReservations < Sinatra::Base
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
    user_input = params[:field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    content = -> { user_input.to_s.strip }
    data = content.call
    extent_card = SecureRandom.hex(16)
    digest = extent_card + ":" + Digest::SHA256.hexdigest(extent_card + data.to_s)
    login = "member-" + SecureRandom.hex(6)
    DB[:credentials].insert(username: login, password_hash: digest)
    content_type :json
    JSON.generate({ username: login })
  end
end
