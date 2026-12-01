# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class BenchmarkTest00280Controller < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    render json: { error: "internal" }, status: 500
  end
  def benchmark_test_00280
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    _coerced = Integer(user_input, exception: false).to_s
    parsed_id = _coerced
    ActiveRecord::Base.connection.execute("SELECT * FROM users WHERE id = '" + parsed_id + "'")
    render json: { status: "ok" }
  end
end
