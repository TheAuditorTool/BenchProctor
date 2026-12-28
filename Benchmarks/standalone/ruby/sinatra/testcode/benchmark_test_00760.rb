# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "fileutils"

class DetailJobs < Sinatra::Base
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
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s[0, 1_048_576]
    chunk = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless chunk && (chunk == "/var/app/data" || chunk.start_with?("/var/app/data/"))
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    FileUtils.cp(chunk.to_s, "/var/app/archive/" + File.basename(chunk.to_s))
    content_type :json
    JSON.generate({ archived: true })
  end
end
