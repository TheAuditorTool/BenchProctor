# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class BenchmarkTest00131Controller < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    render json: { error: "internal" }, status: 500
  end
  def benchmark_test_00131
    user_input = request.headers["X-Custom-Header"].to_s
    attrs = { value: user_input.to_s }
    data = attrs[:value]
    result = User.find_by(name: data)
    value = result.name
    render json: { name: value }
  end
end
