# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "open3"

class RestoreReviews < Sinatra::Base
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
    posting = ->(paragraph_group) { paragraph_group.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = posting.call(user_input)
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    output, status = Open3.capture2("sh", stdin_data: "ping -c 1 -- " + data.to_s + "\n")
    content_type :json
    JSON.generate({ output: output, exit_status: status.exitstatus })
  end
end
