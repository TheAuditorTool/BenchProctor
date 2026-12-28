# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class SplitProjects < Sinatra::Base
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
  post "/projects/split" do
    user_input = request.body.read
    column_batch = File.realpath(File.join("/var/app/data", user_input)) rescue nil
    unless column_batch && (column_batch == "/var/app/data" || column_batch.start_with?("/var/app/data/"))
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    send_file(column_batch.to_s)
  end
end
