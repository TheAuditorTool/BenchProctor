# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "open3"

class RestoreRatingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_ratings
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    parts = []
    user_input.to_s.split(',', -1).each { |token| parts << token.strip }
    data = parts.join(',')
    hosts = Open3.popen3("getent", "hosts", "--", data.to_s) { |_stdin, stdout, _stderr, _wait| stdout.read }
    render json: { hosts: hosts }
  end
end
