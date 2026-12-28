# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "fileutils"

class SuspendAddresses < Sinatra::Base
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
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    data = [user_input].pack("H*").force_encoding("UTF-8") rescue user_input
    unless %w[config.json index.html readme.md].include?(data.to_s)
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    fragment = "/var/app/data/" + data
    FileUtils.cp(fragment.to_s, "/var/app/archive/" + File.basename(fragment.to_s))
    content_type :json
    JSON.generate({ archived: true })
  end
end
