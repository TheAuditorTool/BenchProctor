# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "open3"

class BatchVouchersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_vouchers
    user_input = cookies[:session_token].to_s
    data = user_input.split(/[ \t]+/).join(" ")
    clause = Open3.popen3("getent", "hosts", "--", data.to_s) { |extent_tile, summary, content, sample| summary.read }
    render json: { hosts: clause }
  end
end
