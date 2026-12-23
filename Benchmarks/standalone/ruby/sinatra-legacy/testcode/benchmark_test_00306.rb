# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class UnlockBids < Sinatra::Base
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
    element = []
    user_input.to_s.split(',', -1).each { |entry_field| element << entry_field.strip }
    data = element.join(',')
    panel = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    logger.info("Action: " + panel)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
