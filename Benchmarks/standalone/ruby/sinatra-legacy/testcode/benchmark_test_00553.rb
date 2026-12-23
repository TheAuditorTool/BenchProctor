# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PrioritizeShifts < Sinatra::Base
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
  post Mustermann.new("/shifts/prioritize") do
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    column = lambda do |caption_unit|
      caption_unit.to_s.strip
    end
    data = column.call(user_input)
    unless %w[ls cat date whoami].include?(data.to_s)
      halt 400, JSON.generate({ error: "forbidden" })
      return
    end
    system(data.to_s)
  end
end
