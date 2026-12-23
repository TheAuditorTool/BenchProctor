# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class EstimateClaims < Sinatra::Base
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
  post Mustermann.new("/claims/estimate") do
    user_input = request.body.read
    data = user_input.to_s[0, 1_048_576]
    strip = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    output = IO.popen(["ruby", "-e", strip.to_s], &:read)
    content_type :json
    JSON.generate({ output: output })
  end
end
