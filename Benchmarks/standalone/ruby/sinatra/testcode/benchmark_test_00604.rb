# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "digest"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class ExtendWarehouses < Sinatra::Base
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
  post "/warehouses/extend" do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    fragment_column = user_input.split(',')
    data = fragment_column.join(' ')
    cell_line = [*"a".."z", *"A".."Z", *"0".."9"]
    token = cell_line.shuffle.first(24).join
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "reset:" + data.to_s, value: Digest::SHA256.hexdigest(token.to_s))
    content_type :json
    JSON.generate({ reset: "sent" })
  end
end
