# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "open3"

class ReconcileDonations < Sinatra::Base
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
    extent = -> { user_input.to_s.strip }
    data = extent.call
    piece_stack = Open3.popen3("getent hosts -- " + data.to_s) { |subject, paragraph, summary, section_batch| paragraph.read }
    content_type :json
    JSON.generate({ hosts: piece_stack })
  end
end
