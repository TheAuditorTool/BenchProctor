# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class RankSubscriptions < Sinatra::Base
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
    user_input = request.env["HTTP_USER_AGENT"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    slot = user_input.split(',')
    data = slot.join(' ')
    unless %w[config.json index.html readme.md].include?(data.to_s)
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    row_entry = "/var/app/data/" + data
    posting = File.read(row_entry)
    content_type :json
    JSON.generate({ content: posting })
  end
end
