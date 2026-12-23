# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class NotifyFleets < Sinatra::Base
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
  post Mustermann.new("/fleets/notify") do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    segment = user_input.split(',')
    data = segment.join(' ')
    extent_leaf = data.to_s.delete_prefix("/")
    item = File.read("/var/app/data/" + extent_leaf)
    content_type :json
    JSON.generate({ content: item })
  end
end
