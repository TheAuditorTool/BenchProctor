# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "open3"

class ReserveProjects < Sinatra::Base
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
  post Mustermann.new("/projects/reserve") do
    user_input = request.cookies["session_token"].to_s
    data, = user_input.to_s.partition("\0")
    Open3.capture2e("echo " + data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
