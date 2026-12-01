# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "digest"

class BenchmarkTest00029Controller < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    render json: { error: "internal" }, status: 500
  end
  def benchmark_test_00029
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    pending = user_input.split(',')
    data = ''
    data = pending.shift until pending.empty?
    digest = Digest::MD5.hexdigest(data.to_s)
    render json: { digest: digest }
  end
end
