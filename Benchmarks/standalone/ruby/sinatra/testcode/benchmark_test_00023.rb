# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class BenchmarkTest00023 < Sinatra::Base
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
  post "/benchmark_test_00023" do
    user_input = request.env["HTTP_X_FORWARDED_FOR"].to_s
    data = "%s" % user_input
    content = File.read("/var/app/data/" + data)
    content_type :json
    JSON.generate({ content: content })
  end
end
