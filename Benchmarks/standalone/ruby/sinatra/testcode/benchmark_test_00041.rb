# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ConfirmEstimates < Sinatra::Base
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
  post Mustermann.new("/estimates/confirm") do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    _coerced = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    parsed_bool = _coerced
    eval(parsed_bool)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
