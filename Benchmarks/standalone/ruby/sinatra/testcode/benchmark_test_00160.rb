# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class DuplicateTimesheets < Sinatra::Base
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
    data = user_input.to_s[/\A(.*)\z/m, 1]
    _coerced = Float(data, exception: false).to_s
    parsed_num = _coerced
    output = IO.popen(["ruby", "-e", parsed_num.to_s], &:read)
    content_type :json
    JSON.generate({ output: output })
  end
end
