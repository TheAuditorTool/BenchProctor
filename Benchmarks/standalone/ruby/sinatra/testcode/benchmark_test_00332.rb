# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class BenchmarkTest00332 < Sinatra::Base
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
  post "/benchmark_test_00332" do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    data = JSON.parse(user_input)["value"] rescue ""
    Marshal.load(data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
