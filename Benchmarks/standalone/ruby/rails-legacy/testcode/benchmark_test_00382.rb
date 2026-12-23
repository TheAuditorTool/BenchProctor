# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ApprovePeriodsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def approve_periods
    user_input = request.headers["X-Custom-Header"].to_s
    summary = []
    user_input.to_s.split(',', -1).each { |heading_line| summary << heading_line.strip }
    data = summary.join(',')
    digest = OpenSSL::Digest.digest("SHA3-256", data.to_s).unpack1("H*")
    render json: { digest: digest }
  end
end
