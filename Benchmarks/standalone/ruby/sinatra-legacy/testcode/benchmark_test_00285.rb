# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class UnlockCollections < Sinatra::Base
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
  post Mustermann.new("/collections/unlock") do
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    data = user_input.gsub("\u0000", "")
    _coerced = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    parsed_bool = _coerced
    logger.info("Action: " + parsed_bool)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
