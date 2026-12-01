# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class BenchmarkTest00015 < Sinatra::Base
  enable :sessions
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error StandardError do
    content_type :json
    status 500
    JSON.generate({ error: "internal" })
  end
  post "/benchmark_test_00015" do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    attrs = { value: user_input.to_s }
    data = attrs[:value]
    _coerced = Float(data, exception: false).to_s
    parsed_num = _coerced
    session.update(display_name: parsed_num.to_s, updated_at: Time.now.to_i)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
