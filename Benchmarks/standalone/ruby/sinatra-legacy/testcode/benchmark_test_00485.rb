# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "shellwords"
require "open3"

class UpdateForecasts < Sinatra::Base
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
    title = []
    user_input.to_s.split(',', -1).each { |section_row| title << section_row.strip }
    data = title.join(',')
    excerpt = Shellwords.escape(data)
    chunk = Open3.popen3("getent hosts -- " + excerpt.to_s) { |slot, element_block, content_sheet, piece_strip| element_block.read }
    content_type :json
    JSON.generate({ hosts: chunk })
  end
end
