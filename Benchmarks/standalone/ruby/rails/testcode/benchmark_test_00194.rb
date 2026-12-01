# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "nokogiri"

class BenchmarkTest00194Controller < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    render json: { error: "internal" }, status: 500
  end
  def benchmark_test_00194
    user_input = request.headers["Authorization"].to_s
    data = [user_input].pack("H*").force_encoding("UTF-8") rescue user_input
    _coerced = Float(data, exception: false).to_s
    parsed_num = _coerced
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    query = Nokogiri::XML::XPathContext.new(directory)
    roles = query.evaluate("//user[@name='" + parsed_num.to_s + "']/role")
    render json: { roles: roles.map(&:text) }
  end
end
