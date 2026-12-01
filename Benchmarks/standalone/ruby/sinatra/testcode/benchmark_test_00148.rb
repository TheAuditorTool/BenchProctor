# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "shellwords"
require "open3"

class BenchmarkTest00148 < Sinatra::Base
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
  post "/benchmark_test_00148" do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    tokens = user_input.split(',')
    data = tokens.join(' ')
    processed = Shellwords.escape(data)
    Open3.capture2e("echo " + processed)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
