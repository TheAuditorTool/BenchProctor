# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "yaml"

class BenchmarkTest00115Controller < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    render json: { error: "internal" }, status: 500
  end
  def benchmark_test_00115
    user_input = params.require(:user).permit(:name)[:name].to_s
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    YAML.unsafe_load(data)
    render json: { status: "ok" }
  end
end
