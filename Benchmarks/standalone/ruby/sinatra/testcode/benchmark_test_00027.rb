# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "digest"

class BenchmarkTest00027 < Sinatra::Base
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
  post "/benchmark_test_00027" do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    attrs = { value: user_input.to_s }
    data = attrs[:value]
    digest = Digest::SHA256.hexdigest(data.to_s)
    content_type :json
    JSON.generate({ digest: digest })
  end
end
