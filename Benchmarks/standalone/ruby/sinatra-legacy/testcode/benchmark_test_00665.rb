# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "open3"

class ArchiveArticles < Sinatra::Base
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
    ActiveModel::Type::String.new.cast(user_input)
    part = []
    user_input.to_s.split(',', -1).each { |row_tile| part << row_tile.strip }
    data = part.join(',')
    topic = Open3.popen3("getent hosts -- " + data.to_s) { |slot, title, notice_record, excerpt| title.read }
    content_type :json
    JSON.generate({ hosts: topic })
  end
end
