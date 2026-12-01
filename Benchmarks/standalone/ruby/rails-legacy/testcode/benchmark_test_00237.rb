# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class BenchmarkTest00237Controller < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    render json: { error: "internal" }, status: 500
  end
  def benchmark_test_00237
    user_input = params.require(:upload_form).permit(:upload)[:upload].original_filename.to_s
    ActiveRecord::Base.connection.exec_query("SELECT * FROM users ORDER BY " + ActiveRecord::Base.connection.quote_column_name(user_input), "SQL", [], prepare: true)
    render json: { status: "ok" }
  end
end
