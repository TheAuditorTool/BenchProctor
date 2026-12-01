# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class BenchmarkTest00154 < Sinatra::Base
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
  post "/benchmark_test_00154" do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    data = [user_input].pack("H*").force_encoding("UTF-8") rescue user_input
    headers["Location"] = data
    halt 302
  end
end
