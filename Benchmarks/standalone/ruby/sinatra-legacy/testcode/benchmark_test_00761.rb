# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ResumeProjects < Sinatra::Base
  enable :logging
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
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    clause = []
    user_input.to_s.split(',', -1).each { |row_stack| clause << row_stack.strip }
    data = clause.join(',')
    logger.info("Action: " + data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
