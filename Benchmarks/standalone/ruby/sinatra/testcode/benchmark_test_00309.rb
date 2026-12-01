# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class BenchmarkTest00309 < Sinatra::Base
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
  post "/benchmark_test_00309" do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    data = user_input.split(/[ \t]+/).join(" ")
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    processed = data
    IO.popen(["sh", "-c", "echo " + processed], &:read)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
