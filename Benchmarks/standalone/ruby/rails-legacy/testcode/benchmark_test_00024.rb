# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class BenchmarkTest00024Controller < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    render json: { error: "internal" }, status: 500
  end
  def benchmark_test_00024
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    data = format("%<value>s", value: user_input)
    content = File.read("/var/app/data/" + data)
    render json: { content: content }
  end
end
